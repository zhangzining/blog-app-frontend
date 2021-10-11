<template>
  <v-main v-if="loading">
    <v-app-bar
        flat
        align="center"
        height="60px"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="2" class="text-left pl-0">
            <v-btn icon @click="$router.back()" class="ml-n3" >
              <v-icon color="lighten-1" >mdi-arrow-left</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="8" class="text-center text-truncate mt-3">
            正在加载...
          </v-col>
          <v-col cols="2" class="text-right pr-0">
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-skeleton-loader
              elevation="2"
              type="card-avatar, article"
          ></v-skeleton-loader>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
  <v-main class="full-height" v-else>
    <v-app-bar
        flat
        align="center"
        height="60px"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="2" class="text-left pl-0">
            <v-btn icon @click="$router.back()" class="ml-n3" >
              <v-icon color="lighten-1" >mdi-arrow-left</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="8">
            <div class="mt-3 text-truncate text-center">
              {{form.title}}
            </div>
          </v-col>
          <v-col cols="2" class="text-right pr-0 pt-5">
            <v-menu offset-y >
              <template v-slot:activator="{ on, attrs }">
                <v-btn
                    small
                    icon
                    v-bind="attrs"
                    v-on="on"
                >
                  <v-icon class="lighten-4">mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list dense>
                <v-list-item dense>
                  <v-list-item-title>举报</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <v-container >
<!--      标题-->
      <v-row>
        <v-col cols="12" class="text-h6">
          {{form.title}}
        </v-col>
      </v-row>
      <v-divider class="my-2"></v-divider>
<!--      头像-->
      <v-row>
        <v-col cols="2" class="text-center">
          <v-avatar @click="showImage(getAvatarPath,true)">
            <v-img :src="getAvatarPath" v-if="getAvatarPath"></v-img>
          </v-avatar>
        </v-col>
        <v-col cols="10">
          <v-row class="pt-2">
            <v-col cols="8" class="pb-0 pt-1">
              <span class="text-subtitle-1">{{form.nickname}}</span>
            </v-col>
            <!--            关注按钮-->
            <v-col cols="4" class="pb-0 pt-1 text-right">
                  <v-btn
                      small
                      color="primary"
                      v-if="userSubscribed" @click="userSubscribed=false"
                  >
                    已关注
                  </v-btn>
              <v-btn
                      small
                      outlined
                      color="primary"
                      v-else  @click="userSubscribed=true"
                  >
                    <v-icon class="lighten-4">mdi-plus</v-icon>关注
                  </v-btn>
            </v-col>
            <v-col cols="12" class="text-caption py-0">
              {{form.description}}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
<!--      内容-->
      <v-row>
        <v-col v-html="form.content" style="text-align: justify">

        </v-col>
      </v-row>
<!--      底部信息-->
      <v-row class="mt-5">
        <v-col cols="6" class="py-0 text-caption">
          {{form.createTime}}
        </v-col>
        <v-col cols="6" class="py-0 text-caption text-right">
          <v-icon @click="showComments = !showComments">mdi-forum-outline</v-icon>
          10
          <v-icon class="ml-3" color="primary" v-if="liked" @click="liked=false">mdi-thumb-up</v-icon>
          <v-icon class="ml-3" v-else @click="liked=true">mdi-thumb-up-outline</v-icon>
          10
          <v-icon class="ml-3" color="primary" v-if="subscribed" @click="subscribed=false">mdi-heart</v-icon>
          <v-icon class="ml-3" v-else @click="subscribed=true">mdi-heart-outline</v-icon>
          10
        </v-col>
      </v-row>
      <v-divider class="mb-3 mt-5"  id="comments"></v-divider>
    </v-container>

    <v-container v-show="showAddComment">
      <!--      添加评论-->
      <v-row >
        <v-col cols="12">
          <v-card >
            <v-row class="px-4">
              <v-col cols="auto">
                <span class="text-subtitle-1">添加评论</span>
              </v-col>
              <v-col cols="auto" class="ml-auto">
                <v-btn small @click="showAddComment=false">取消</v-btn>
                <v-btn small color="primary" class="ml-1">确定</v-btn>
              </v-col>
            </v-row>
            <v-card-text class="pb-0">
              <v-textarea
                  outlined
                  auto-grow
                  counter="100"
                  value="The Woodman set to work at once, and so sharp was his axe that the tree was soon chopped nearly through."
              ></v-textarea>

            </v-card-text>
            <v-card-text class="pt-0">
              <my-image-upload >

              </my-image-upload>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <v-container v-if="showComments" class="mb-15">
      <!--      用户评论-->
      <v-row v-for="i in 10" :key="i">
        <v-col cols="2" class="text-center">
          <v-avatar>
            <v-img src="@/assets/avatar.svg"></v-img>
          </v-avatar>
        </v-col>
        <v-col cols="10">
          <v-row>
            <v-col cols="8" class="pb-0 pt-1">
              <span class="text-subtitle-1">用户名</span>
            </v-col>
            <!--            菜单按钮-->
            <v-col cols="4" class="pb-0 pt-1 text-right">
              <v-menu offset-y>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                      small
                      icon
                      v-bind="attrs"
                      v-on="on"
                  >
                    <v-icon class="lighten-4">mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list dense>
                  <v-list-item dense>
                    <v-list-item-title>举报</v-list-item-title>
                  </v-list-item>
                  <v-list-item dense>
                    <v-list-item-title>删除</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-col>
            <v-col cols="12" class="text-caption py-0">
              干性|干干|阿嘎嘎嘎过|啊嘎嘎
            </v-col>
            <v-col cols="12" class=" py-0">
              <v-rating
                  readonly
                  background-color="yellow accent-4"
                  color="yellow accent-4"
                  dense
                  half-increments
                  hover
                  :value="3.8"
                  size="18">

              </v-rating>
            </v-col>
            <v-col cols="12" class="py-2 text-subtitle-2">
              你好好好好好好好好好好熬好好 奥哈哦哈哦哈哦哈哦哈哦哈哦哈哦哈哦哈哦哈哦哈噢噢啊好哈
            </v-col>
            <v-col cols="6" class="py-0 text-caption">
              2021-01-23
            </v-col>
            <v-col cols="6" class="py-0 text-caption text-right">
              <v-icon color="primary" v-if="subscribed">mdi-thumb-up</v-icon>
              <v-icon v-else>mdi-thumb-up-outline</v-icon>
              10
              <v-icon class="ml-3" color="primary" v-if="subscribed">mdi-heart</v-icon>
              <v-icon class="ml-3" v-else>mdi-heart-outline</v-icon>
              10
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <load-more :loading="loadingComments" @onLoadMore="loadMoreComment"></load-more>
    </v-container>


    <!--    添加评论按钮-->
    <v-bottom-navigation
        color="primary"
        fixed
        v-if="showComments"
    >
      <v-row no-gutters>
        <v-col cols="12" class="text-center bg-main-color">
          <v-row align="center" no-gutters class="full-height">
            <v-col cols="12" @click="addComment">
              <v-icon size="28" color="white">mdi-plus</v-icon>
              <span class="white--text text-subtitle-1">添加评论</span>
            </v-col>
          </v-row>

        </v-col>
      </v-row>
    </v-bottom-navigation>

    <show-big-image :show="imgOverlay" @dismiss="imgOverlay=false" :src="imgSrc"></show-big-image>

  </v-main>
</template>

<script>
import MyImageUpload from "../components/MyImageUpload";
import LoadMore from "../components/LoadMore";
import ShowBigImage from "../components/ShowBigImage";
import {baseUrl,imgPrefixUrl} from "../myConfig";
import {printMsg,b64_to_utf8} from "../util/util";

export default {
  name: "Article",
  components:{MyImageUpload,LoadMore,ShowBigImage},
  data:()=>({
    form:{
      aid:'',
      title:"这是一篇文章",
      subscribed:true,
      liked:true,
      userSubscribed:true,
      content:'',
      showComments:true,
    },
    loading:true,
    article:{
      aid:'',
    },

    subscribed:true,
    liked:true,
    userSubscribed:true,

    showComments:true,
    showAddComment:true,

    loadingComments:false,
    imgOverlay:false,
    imgSrc:'',
  }),
  methods:{
    addComment(){
      this.showAddComment=true;
      let add = document.getElementById("comments")
      add.scrollIntoView()

    },
    loadMoreComment(){
      this.loadingComments = true;
      setTimeout( ()=>{
        this.loadingComments = false
      },3000)
    },
    showImage(src,raw=false){
      if (!raw){
        src = baseUrl+imgPrefixUrl+src;
      }
      this.imgSrc = src;
      this.imgOverlay=true;
    },
    getArticles(){
      let data = {aid:this.form.aid}
      this.$http.post('article/listArticle', data).then(res => {
        printMsg(res.data)
        this.form = res.data[0]
        this.form = Object.assign(res.data[0],res.data[0].publisherUser)
        this.form.content = b64_to_utf8(this.form.content)
        this.processContent()
        this.loading = false
      }).catch(res => {
        this.$emit("toast",res.msg)
      })
    },

    processContent(){
      // 处理content中的图片和链接的url
      this.form.content = this.form.content.replace(/src="(.*?)"/,`src="${baseUrl+imgPrefixUrl}$1"`)
    },

  },
  //监控pid变化手动更新页面内容
  watch:{
    '$route':{
      handler(){
        this.form.aid = this.$route.params.aid
        this.getArticles()
      },
      deep:true
    }
  },
  computed:{
    getAvatarPath(){
      if (this.form.avatar){
        return baseUrl+imgPrefixUrl+this.form.avatar
      }else{
        return this.$store.getters.getAvatar
      }
    }
  },
  beforeMount() {
    this.form.aid = this.$route.params.aid
    this.getArticles()
  }
}
</script>

<style scoped>

</style>
