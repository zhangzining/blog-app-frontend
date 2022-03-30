<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-data-table
            :headers="headers"
            :items="papers"
            item-key="pid"
            class="elevation-1"
            disable-filtering
            :loading="loading"
            :options.sync="options"
            :server-items-length="total"
            loading-text="正在加载~"
            no-data-text="没有数据"
            no-results-text="找不到哦"
            :footer-props="{itemsPerPageAllText:'所有',itemsPerPageText:'每页条数'}"
        >
          <template v-slot:top>
            <v-toolbar flat color="secondary">
              <template v-slot:extension>
                <!--                搜索条件表单-->
                <v-row class="mt-1">
                  <v-col cols="6">

                  </v-col>
                  <v-col cols="3">
                    <v-select height="20"
                              dense
                              clearable
                              outlined
                              label="试卷类型"
                              v-model="searchType"
                              :items="types"
                              item-text="valueName"
                              item-value="value"
                    ></v-select>
                  </v-col>
                  <v-col cols="3">
                    <v-text-field height="20"
                                  clearable
                                  dense
                                  v-model="searchPaper"
                                  outlined
                                  label="试卷名称"
                                  @keypress.enter.stop="getPaper"
                    >
                      <template v-slot:append-outer>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on, attrs }">
                            <v-icon v-bind="attrs"
                                    v-on="on"
                                    class="mr-2"
                                    @click="getPaper"
                            >
                              mdi-magnify
                            </v-icon>
                          </template>
                          <span>搜索</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
              </template>
              <v-toolbar-title>试卷管理</v-toolbar-title>
              <v-spacer></v-spacer>

              <v-btn icon>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on, attrs }">
                    <v-icon v-bind="attrs"
                            v-on="on"
                            @click="gotoNewPaper"
                    >
                      mdi-plus-circle-outline
                    </v-icon>
                  </template>
                  <span>新增</span>
                </v-tooltip>
              </v-btn>
            </v-toolbar>
          </template>

          <template v-slot:item.actions="{ item }">
            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-icon v-bind="attrs"
                        v-on="on"
                        class="mr-2"
                        @click="gotoDetailPaper(item)"
                >
                  mdi-file-find
                </v-icon>
              </template>
              <span>详情</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-icon v-bind="attrs"
                        v-on="on"
                        class="mr-2"
                        @click="goEditPaper(item)"
                >
                  mdi-pencil
                </v-icon>
              </template>
              <span>修改</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-icon v-bind="attrs"
                        v-on="on"
                        class="mr-2"
                        @click="gotoDelPaper(item)"
                >
                  mdi-delete
                </v-icon>
              </template>
              <span>删除</span>
            </v-tooltip>
          </template>
        </v-data-table>
      </v-col>
    </v-row>

    <!--    删除产品信息-->
    <v-dialog
        v-model="DelDialog"
        max-width="800px"
    >
      <v-card>
        <v-card-title>
          确认删除 {{ formDel.title }} 吗？
        </v-card-title>
        <v-card-actions>
          <v-btn color="grey" class="ml-auto mr-2" dark @click="DelDialog = false">取消</v-btn>
          <v-btn color="red" dark @click="doDelPaper">删除</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import {rules,simpleCopy} from "../../util/util";
import {baseUrl, imgPrefixUrl} from "../../myConfig";


export default {
  name: "PaperManage",
  data: () => ({
    rules: rules,
    searchPaper: '',
    searchType: '',
    headers: [
      {text: '标题', value: 'title', align: 'center', sortable: false},
      {text: '类型', value: 'type', align: 'center', sortable: false},
      {text: '测试时长', value: 'duration', align: 'center', sortable: false,},
      {text: '试卷标签', value: 'tag', align: 'center', sortable: false,},
      {text: '题目数量', value: 'questionCount', align: 'center', sortable: false,},
      {text: '题目总分', value: 'totalScore', align: 'center', sortable: false,},
      {text: '创建时间', value: 'createTime', align: 'center', sortable: false,},
      {text: '过期时间', value: 'expireTime', align: 'center', sortable: false,},
      {text: '操作', value: 'actions', align: 'center', sortable: false,},
    ],
    papers: [],
    formDel: {
      uid:'',
      pid: '',
      title:'',
    },
    options: {},
    total: 0,
    loading: false,
    types: [
      {value:'limited',valueName:"限时"},
      {value:'unlimited',valueName:"不限时"},
      {value: 'today', valueName: "每日答题"},
    ],
    brands: [],
    picScale: 95,
    DelDialog:false,
  }),
  watch: {
    options: {
      handler() {
        this.getPaper()
      },
      deep: true,
    },
  },
  methods: {
    simpleCopy,
    gotoNewPaper() {
      this.$emit('newTab', {title: '新建试卷', route: '/admin/newPaper'})
    },
    gotoDetailPaper(item) {
      this.$emit('newTab', {title: '试卷详情', route: '/admin/detailPaper?pid='+item.pid})
    },
    goEditPaper(item){
      this.$emit('newTab', {title: '修改试卷', route: '/admin/editPaper?pid='+item.pid})
    },
    gotoDelPaper(item){
      simpleCopy(item,this.formDel)
      this.DelDialog = true
    },
    getPaper() {
      this.loading = true
      const {sortBy, sortDesc, page, itemsPerPage} = this.options
      let data = {
        title: this.searchPaper,
        type: this.searchType,
        page: page,
        row: itemsPerPage
      }
      this.$http.post('paper/listPaper', data).then(res => {
        this.papers = res.data?res.data:[]
        this.papers = this.papers.map(a=>{
          if (a.type === 'limited') a.type = "限时"
          if (a.type === 'unlimited') a.type = "不限时"
          if (a.type === 'today') a.type = "每日答题"
          a.expireTime = a.expireTime.replace('T',' ')
          return a
        })
        this.total = res.total
        this.loading = false
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.loading = false
      })
    },
    getKeyValues(key, store) {
      let data = {
        key: key
      }
      this.$http.post('constant/listConstant', data).then(res => {
        this[store] = res.data[0].values
      }).catch(res => {
        this[store] = []
      })
    },
    doDelPaper(){
      let data = this.formDel
      this.$http.post('paper/deletePaper', data).then(res => {
        this.getPaper()
        this.DelDialog = false
        this.$emit("toast","删除成功")
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.DelDialog = false
        this.loading = false
      })
    }
  },
  mounted() {
    // this.getPaper()
  },
  computed:{

  }
}
</script>

<style scoped>

</style>
