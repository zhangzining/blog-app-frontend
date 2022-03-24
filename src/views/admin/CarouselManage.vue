<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-data-table
            :headers="headers"
            :items="carousels"
            item-key="cid"
            class="elevation-1"
            disable-filtering
            show-expand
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
                  <v-col cols="3" offset="9">
                    <v-text-field height="20"
                                  clearable
                                  dense
                                  v-model="searchTitle"
                                  outlined
                                  label="标题"
                                  @keypress.enter.stop="getCarousels"
                    >
                      <template v-slot:append-outer>
                        <v-icon @click="getCarousels">
                          mdi-magnify
                        </v-icon>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
              </template>
              <v-toolbar-title>轮播图管理</v-toolbar-title>
              <v-spacer></v-spacer>

              <v-btn icon @click="gotoNewProduction">
                <v-icon>mdi-plus-circle-outline</v-icon>
              </v-btn>
            </v-toolbar>
          </template>
          <template v-slot:expanded-item="{ headers, item }">
            <!--            子菜单 表格-->
            <td :colspan="headers.length" class="pa-0" style="height: 110px">
              <v-row justify="center" class="full-width" style="height: 100px">
                <v-col cols="auto" class="pa-1" >
                  <v-card :height="picScale" :width="picScale" >
                    <v-img :height="picScale" :width="picScale" :src="baseUrl+imgPrefixUrl+item.picture" @click="showImg(baseUrl+imgPrefixUrl+item.picture)">
                    </v-img>
                  </v-card>
                </v-col>
              </v-row>
            </td>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon
                class="mr-2"
                @click="goEditCarousel(item)"
            >
              mdi-pencil
            </v-icon>
            <v-icon
                @click="simpleCopy(item,formDel);DelDialog=true"
            >
              mdi-delete
            </v-icon>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
    <!--    展示大图-->
    <show-big-image
        :show="showBigImg"
        :src="imgSrc"
        @dismiss="showBigImg =false"
    >

    </show-big-image>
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
          <v-btn color="red" dark @click="delProduction(formDel)">删除</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


  </v-container>
</template>

<script>
import {rules,simpleCopy} from "../../util/util";
import {baseUrl, imgPrefixUrl} from "../../myConfig";
import ShowBigImage from "../../components/ShowBigImage";


export default {
  name: "ProductionManage",
  components:{ShowBigImage},
  data: () => ({
    rules: rules,
    baseUrl:baseUrl,
    imgPrefixUrl:imgPrefixUrl,
    searchTitle: '',
    headers: [
      {text: '标题', value: 'title', align: 'center', sortable: false},
      {text: '类型', value: 'type', align: 'center', sortable: false},
      {text: '内容标题', value: 'previewTitle', align: 'center', sortable: false,},
      {text: '创建时间', value: 'createTime', align: 'center', sortable: false,},
      {text: '操作', value: 'actions', align: 'center', sortable: false,},
      {text: '', value: 'data-table-expand', align: 'center', sortable: false,},
    ],
    carousels: [],
    formDel: {
      cid: '',
      title:'',
    },
    options: {},
    total: 0,
    loading: false,
    picScale: 95,
    showBigImg:false,
    imgSrc:false,
    DelDialog:false,
  }),
  watch: {
    options: {
      handler() {
        this.getCarousels()
      },
      deep: true,
    },
  },
  methods: {
    simpleCopy,
    gotoNewProduction() {
      this.$emit('newTab', {title: '新建轮播图', route: '/admin/newCarousel'})
    },
    getCarousels() {
      this.loading = true
      const {sortBy, sortDesc, page, itemsPerPage} = this.options
      let data = {
        title:this.searchTitle,
        page: page,
        row: itemsPerPage
      }
      this.$http.post('carousel/listCarousel', data).then(res => {
        this.carousels = res.data?res.data:[]
        this.total = res.total
        this.loading = false
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.loading = false
      })
    },
    showImg:function (img){
      this.showBigImg = true
      this.imgSrc = img
    },
    goEditCarousel(item){
      this.$emit('newTab', {title: '修改轮播图', route: '/admin/editCarousel?cid='+item.cid})
    },
    delProduction(){
      let data = this.formDel
      this.$http.post('carousel/deleteCarousel', data).then(res => {
        this.getCarousels()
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
  },
  computed:{

  }
}
</script>

<style scoped>

</style>
