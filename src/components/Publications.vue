<template>
  <v-container class="mt-0 pt-0 mb-15">
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        产品点评
      </v-subheader>


      <v-list-item
          :key="item.title"
          v-for="(item, index) in reviews"
          @click="$router.push('/article/'+item.aid)"
      >
        <v-list-item-avatar size="70" rounded>
          <v-avatar color="secondary" rounded  size="70"><span class="white--text text-h5">{{ item.title }}</span>
          </v-avatar>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.title}}</v-list-item-title>
          <v-list-item-subtitle>{{item.commentCount}}条评论 {{item.approveCount}}个点赞 {{item.favouriteCount}}次收藏</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-if="!(reviews.length||loadingReviews)" class="text-center">还没有写产品点评哦</v-card-subtitle>
      <load-more :loading="loadingReviews" v-if="hasMoreReviews" @onLoadMore="getUserReviews"></load-more>
    </v-list>
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        心得笔记
      </v-subheader>


      <v-list-item
          :key="item.title"
          v-for="(item, index) in articles"
          @click="$router.push('/article/'+item.aid)"
      >
        <v-list-item-avatar size="70" rounded>
          <v-avatar color="secondary" rounded  size="70"><span class="white--text text-h5">{{ item.title }}</span>
          </v-avatar>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.title}}</v-list-item-title>
          <v-list-item-subtitle>{{item.commentCount}}条评论 {{item.approveCount}}个点赞 {{item.favouriteCount}}次收藏</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-if="!(articles.length||loadingArticles)" class="text-center">还没有写心得笔记哦</v-card-subtitle>
      <load-more :loading="loadingArticles" v-if="hasMoreArticles" @onLoadMore="getUserArticles"></load-more>
    </v-list>
  </v-container>
</template>

<script>
import {baseUrl, imgPrefixUrl} from "../myConfig";
import LoadMore from "./LoadMore";

export default {
  name: "views",
  components: {LoadMore},
  props:['fromUid'],
  data: () => ({
    reviews: [
    ],
    articles: [
    ],
    loadingReviews:true,
    loadingArticles:true,
    hasMoreReviews:true,
    hasMoreArticles:true,
    reviewPage:{
      page:0,
      row:5
    },
    articlePage:{
      page:0,
      row:5
    }
  }),
  methods: {
    getUserReviews(){
      this.loadingReviews = true
      let data = {
        currentUid:this.fromUid,
        type:'review',
        page:1,
        row:(this.reviewPage.page+=1)*this.reviewPage.row
      }
      this.$http.post('article/listUserArticle', data).then(res => {
        this.reviews = res.data || []
        this.loadingReviews = false
        if (res.total===this.reviews.length){
          this.hasMoreReviews = false
        }
      }).catch(res => {
        this.$emit("toast", res.msg)
        this.loadingArticles = false
      })
    },
    getUserArticles(){
      this.loadingArticles = true
      let data = {
        currentUid:this.fromUid,
        type:'article',
        page:1,
        row:(this.articlePage.page+=1)*this.articlePage.row
      }
      this.$http.post('article/listUserArticle', data).then(res => {
        this.articles = res.data || []
        this.loadingArticles = false
        if (res.total===this.articles.length){
          this.hasMoreArticles = false
        }
      }).catch(res => {
        this.$emit("toast", res.msg)
        this.loadingArticles = false
      })
    },
    getImg(img){
      if (img){
        return baseUrl+imgPrefixUrl+img
      }else{
        return ''
      }
    }
  },
  created() {
    this.getUserReviews()
    this.getUserArticles()

  }
}
</script>

<style scoped>

</style>
