<template>
  <v-main>
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
        color="white"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="12" class="px-0">
            <v-chip color="grey lighten-2" class="full-width" to="/search">
              <v-icon size="20" color="grey lighten-1">mdi-magnify</v-icon>
              &nbsp;<span class="text--lighten-1">搜索感兴趣的文章</span>
            </v-chip>
          </v-col>
        </v-row>
      </v-container>


    </v-app-bar>
    <v-container class="pt-15">
      <v-tabs
          v-model="tabModel"
          center-active
          color="secondary"
      >
        <v-tab key="0">
          产品
        </v-tab>
        <v-tab v-for="(tag,index) in article" :key="index+1" v-text="tag.tag?tag.tag:'文章'">

        </v-tab>

      </v-tabs>
      <v-tabs-items v-model="tabModel">
        <!--        产品-->
        <v-tab-item key="0">
          <v-list three-line>
            <v-list-item v-for="(li,index) in production.items" :key="index" :to="`/production/${li.pid}`">
              <v-list-item-avatar rounded size="70">
                <v-img v-if="getImgPath(li.pictureList[0])" :src="getImgPath(li.pictureList[0])"></v-img>
                <v-img v-else src="@/assets/index-logo.png"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title>{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ li.brandName }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
          <load-more v-if="production.hasMore" :loading="production.loading" @onLoadMore="getProductions"></load-more>
        </v-tab-item>
        <!--        文章-->
        <v-tab-item v-for="(tag,index) in article" :key="index+1">
          <v-list three-line>
            <v-list-item v-for="(li,index) in tag.items" :key="index" :to="`/article/${li.aid}`">
              <v-list-item-avatar rounded size="70">
                <v-avatar color="secondary" rounded size="70"><span class="white--text text-h5">{{ li.title }}</span>
                </v-avatar>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title>{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ li.subtitle }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
          <load-more v-if="tag.hasMore" :loading="tag.loading" @onLoadMore="getArticles(tag)"></load-more>
        </v-tab-item>
        <!--        话题-->
        <!--        <v-tab-item key="2">-->
        <!--          <v-list three-line>-->
        <!--            <v-list-item v-for="(li,index) in searchResult[2].list" :key="index">-->
        <!--              <v-list-item-avatar rounded size="70">-->
        <!--                <v-avatar color="secondary" rounded size="70"><span class="white&#45;&#45;text text-h5">{{ li.title }}</span>-->
        <!--                </v-avatar>-->
        <!--              </v-list-item-avatar>-->
        <!--              <v-list-item-content>-->
        <!--                <v-list-item-title>{{ li.title }}</v-list-item-title>-->
        <!--                <v-list-item-subtitle>{{ li.subtitle }}</v-list-item-subtitle>-->
        <!--              </v-list-item-content>-->
        <!--            </v-list-item>-->
        <!--          </v-list>-->
        <!--        </v-tab-item>-->


      </v-tabs-items>
    </v-container>
  </v-main>
</template>

<script>
import {baseUrl, imgPrefixUrl} from "../myConfig";
import LoadMore from "../components/LoadMore";
import {printMsg} from "../util/util";

export default {
  name: "Discover",
  components: {LoadMore},
  data: () => ({
    tabModel: 0,
    production: {
      page: 1,
      row: 5,
      loading: false,
      hasMore: true,
      items: []
    },
    article: [
      {
        tag:'',
        page:1,
        row:5,
        loading:false,
        hasMore: true,
        items:[]
      }
    ],
    tags: [],

  }),
  methods: {
    getImgPath(avatar) {
      if (avatar) {
        return baseUrl + imgPrefixUrl + avatar
      } else {
        return ''
      }
    },
    getProductions() {
      this.$http.post('production/listProduction', {page:this.production.page,row:this.production.row}).then(res => {
        this.production.items = this.production.items.concat(res.data)
        if (res.data.length<this.production.row){
          this.production.hasMore = false
        }else{
          this.production.page+=1
        }
      }).catch(res => {
        this.$emit("toast",res.msg)
        this.loading = false
      })
    },
    getArticles(obj) {
      this.$http.post('article/listArticle',{tags:obj.tag,page:obj.page,row:obj.row}).then(res=>{
        obj.items = obj.items.concat(res.data)
        if (res.data.length<obj.row){
          obj.hasMore = false
        }else{
          obj.page+=1
        }
      }).catch(res=>{
        this.$emit('toast',res.msg)
      })
    },
    initArticles() {
      for (const tag of this.tags) {
        let o = {
          tag: tag,
          page: 1,
          row: 5,
          loading: false,
          hasMore: true,
          items: []
        }
        this.article.push(o)
      }

      for (const tag of this.article) {
        this.getArticles(tag)
      }
    }
  },
  beforeMount() {
    if (window.localStorage.getItem("tags")) {
      this.tags = window.localStorage.getItem("tags").split(',').filter(a => !!a)
    }
    this.getProductions()
    this.initArticles()
  }
}
</script>

<style scoped>

</style>
