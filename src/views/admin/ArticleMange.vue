<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-data-table
            :headers="headers"
            :items="articles"
            item-key="aid"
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

<!--                  <v-col cols="3" offset="3">-->
<!--                    <v-select height="20"-->
<!--                              dense-->
<!--                              clearable-->
<!--                              outlined-->
<!--                              label="品牌"-->
<!--                              v-model="searchBrand"-->
<!--                              :items="brands"-->
<!--                              item-text="valueName"-->
<!--                              item-value="value"-->
<!--                    ></v-select>-->
<!--                  </v-col>-->
<!--                  <v-col cols="3">-->
<!--                    <v-select height="20"-->
<!--                              dense-->
<!--                              clearable-->
<!--                              outlined-->
<!--                              label="商品类型"-->
<!--                              v-model="searchType"-->
<!--                              :items="types"-->
<!--                              item-text="valueName"-->
<!--                              item-value="value"-->
<!--                    ></v-select>-->
<!--                  </v-col>-->
                  <v-col cols="3" offset="9">
                    <v-text-field height="20"
                                  clearable
                                  dense
                                  v-model="searchTitle"
                                  outlined
                                  label="文章标题"
                                  @keypress.enter.stop="getArticles"
                    >
                      <template v-slot:append-outer>
                        <v-icon @click="getArticles">
                          mdi-magnify
                        </v-icon>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
              </template>
              <v-toolbar-title>文章管理</v-toolbar-title>
              <v-spacer></v-spacer>

              <v-btn icon @click="gotoNewArticle">
                <v-icon>mdi-plus-circle-outline</v-icon>
              </v-btn>
            </v-toolbar>
          </template>
          <template v-slot:expanded-item="{ headers, item }">
            <!--            子菜单 表格-->
            <td :colspan="headers.length" class="pa-3" v-html="item.content"></td>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon
                class="mr-2"
                @click="goEditArticle(item)"
            >
              mdi-pencil
            </v-icon>
            <v-icon
                class="mr-2"
                @click="simpleCopy(item,formDel);DelDialog=true"
            >
              mdi-delete
            </v-icon>
            <v-icon
                @click="showImg(item.coverImage)"
            >
              mdi-panorama-variant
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
    <!--    删除商品信息-->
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
import {rules,simpleCopy,b64_to_utf8} from "../../util/util";
import {baseUrl, imgPrefixUrl} from "../../myConfig";
import ShowBigImage from "../../components/ShowBigImage";


export default {
  name: "ProductionManage",
  components:{ShowBigImage},
  data: () => ({
    rules: rules,
    searchTitle: '',
    headers: [
      {text: '文章标题', value: 'title', align: 'center', sortable: false},
      {text: '文章简介', value: 'tags', align: 'center', sortable: false},
      {text: '奖励时间(分钟)', value: 'bonusTime', align: 'center', sortable: false},
      {text: '奖励分数', value: 'bonusScore', align: 'center', sortable: false},
      {text: '创建时间', value: 'createTime', align: 'center', sortable: false,},
      {text: '操作', value: 'actions', align: 'center', sortable: false,},
      {text: '', value: 'data-table-expand', align: 'center', sortable: false,},
    ],
    articles: [],
    formDel: {
      aid: '',
      title:'',
    },
    options: {},
    total: 0,
    loading: false,
    types: [],
    brands: [],
    picScale: 95,
    showBigImg:false,
    imgSrc:'',
    DelDialog:false,
  }),
  watch: {
    options: {
      handler() {
        this.getArticles()
      },
      deep: true,
    },
  },
  methods: {
    simpleCopy,
    gotoNewArticle() {
      this.$emit('newTab', {title: '新建文章', route: '/admin/newArticle'})
    },
    getArticles() {
      this.loading = true
      const {sortBy, sortDesc, page, itemsPerPage} = this.options
      let data = {
        currentUid: this.$store.state.uid,
        title: this.searchTitle,
        type:'article',
        page: page,
        row: itemsPerPage
      }
      this.$http.post('article/listUserArticle', data).then(res => {
        this.articles = res.data?res.data:[]
        this.articles.map(a=>{
          if (a.content){
            a.content = b64_to_utf8(a.content)
            a.content = a.content.replace(/src="(.*?)"/g,`src="${baseUrl+imgPrefixUrl}$1"`)
          }
          if (a.tags.length > 0){
            a.tags = a.tags.substring(0,10)+"..."
          }
        })
        this.total = res.total
        this.loading = false
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.loading = false
      })
    },
    showImg:function (img){
      this.showBigImg = true
      this.imgSrc = baseUrl+imgPrefixUrl+img
    },
    goEditArticle(item){
      this.$emit('newTab', {title: '修改文章', route: '/admin/editArticle?aid='+item.aid})
    },
    delProduction(){
      let data = this.formDel
      this.$http.post('article/deleteArticle', data).then(res => {
        this.getArticles()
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
    this.getArticles()
  },
  computed:{

  }
}
</script>

<style scoped>

</style>
