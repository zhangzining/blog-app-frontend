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
              type="card-avatar, article, divider,article,actions"
          ></v-skeleton-loader>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
  <v-main v-else class="full-height">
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
            {{ form.title }}
          </v-col>
          <v-col cols="2" class="text-right pr-0">
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <v-container>
      <!--       主图-->
      <v-row no-gutters>
        <v-col cols="5">
          <v-img v-if="form.pictures[0]" :src="baseUrl+imgPrefixUrl+form.pictures[0]"></v-img>
        </v-col>
        <v-col cols="7">
          <v-card elevation="0">
            <v-card-title class="pt-0">
              {{ form.title }}
            </v-card-title>
            <v-card-subtitle class="py-0">
              {{ form.brandName }}
            </v-card-subtitle>
            <v-card-subtitle class="py-0">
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
              <div class="text-caption">3.5</div>
            </v-card-subtitle>
          </v-card>
        </v-col>
      </v-row>
      <!--      详细信息-->
      <v-row no-gutters>
        <v-col cols="12">
          <v-simple-table >
            <template v-slot:default>
              <thead>
              <tr>
                <th colspan="2" style="font-size: 1rem">详细信息</th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td style="min-width: 100px">品牌</td>
                <td>{{ form.brand }} {{form.brandName}}</td>
              </tr>
              <tr>
                <td>品类</td>
                <td>{{ form.type }}</td>
              </tr>
              <tr>
                <td>规格</td>
                <td>{{ form.size }}</td>
              </tr>
              <tr>
                <td>参考价格</td>
                <td>￥{{ form.price }}</td>
              </tr>
              <tr>
                <td>主要功能</td>
                <td>{{ form.usage }}</td>
              </tr>
              <tr>
                <td>适合肤质</td>
                <td>{{ form.forSkin }}</td>
              </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-col>
        <v-col cols="4" class="pa-1" v-for="(name,i) in form.pictures" @click="showImage(name,false)" :key="i">
          <v-img v-if="name" :src="baseUrl+imgPrefixUrl+name"></v-img>
        </v-col>
      </v-row>

      <v-divider class="my-2" v-if="cps.length>0"></v-divider>
      <!--      完美搭配-->
      <v-row v-if="cps.length>0">
        <v-col cols="12" class="pb-0">
          <div class="text-subtitle-1">完美搭配<span class="text-caption ml-1 pb-1" style="color: #FCB8C0">最佳CP</span></div>
        </v-col>
        <v-col cols="12" class="pt-0" style="white-space: nowrap;overflow-x: auto;overflow-scrolling: touch">
          <v-card elevation="0" width="100px" style="background-color: rgba(238,238,238,0.71);"
                  class="pa-1 my-1 mr-2 d-inline-block" v-for="(item,i) in cps" :key="i" @click="$router.push('/production/'+item.pid)" >
            <v-img v-if="item.pictures[0]" :src="baseUrl+imgPrefixUrl+item.pictures[0]"></v-img>
            <v-card-subtitle class="pa-0 pt-1 text-center overflow-hidden" style="max-height: 2.6rem">
              {{item.title}} <br>
              {{item.brandName}}
            </v-card-subtitle>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <!--    评论-->
    <v-container class="mb-15" id="comments">
      <v-divider class="mb-2"></v-divider>
      <v-row>
        <v-col cols="12">
          <div class="text-subtitle-1">评论 {{myNumberFormat(123412341324)}}</div>
        </v-col>
      </v-row>
<!--      添加评论-->
      <v-row v-show="newComment">
        <v-col cols="12">
          <v-card >
            <v-row class="px-4">
              <v-col cols="auto">
                <span class="text-subtitle-1">添加评论</span>
              </v-col>
              <v-col cols="auto" class="ml-auto">
                <v-btn small @click="newComment=false">取消</v-btn>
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

<!--      用户评论-->
      <v-row v-for="i in 10" :key="i">
        <v-col cols="2" class="text-center">
          <v-avatar @click="toUserInfo(i)">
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
      <load-more :loading="loadingProductions" @onLoadMore="loadMoreProduction"></load-more>
    </v-container>
<!--    收藏和添加评论按钮-->
    <v-bottom-navigation
        color="primary"
        fixed
    >
      <v-row no-gutters>
        <v-col cols="6" class="text-center">
          <v-row align="center" no-gutters class="full-height">
            <v-col cols="12" v-if="collected" @click="collected=false">
              <v-icon size="28" color="primary">mdi-star</v-icon>
              <span class="grey--text text-subtitle-1">已收藏 {{ myNumberFormat(123123) }}</span>
            </v-col>
            <v-col cols="12" v-else @click="collected=true">
              <v-icon size="28">mdi-star-outline</v-icon>
              <span class="grey--text text-subtitle-1">点击收藏 {{ myNumberFormat(545369456) }}</span>
            </v-col>
          </v-row>

        </v-col>
        <v-col cols="6" class="text-center bg-main-color">
          <v-row align="center" no-gutters class="full-height">
            <v-col cols="12" @click="addComment">
              <v-icon size="28" color="white">mdi-plus</v-icon>
              <span class="white--text text-subtitle-1">添加评论</span>
            </v-col>
          </v-row>

        </v-col>
      </v-row>
    </v-bottom-navigation>
<!--    展示大图-->
    <show-big-image :show="imgOverlay" @dismiss="imgOverlay=false" :src="imgSrc"></show-big-image>


  </v-main>
</template>

<script>
import MyImageUpload from "../components/MyImageUpload";
import LoadMore from "../components/LoadMore";
import ShowBigImage from "../components/ShowBigImage";
import {myNumberFormat, simpleCopy,printMsg} from "../util/util";
import {baseUrl, imgPrefixUrl} from "../myConfig";

export default {

  name: "Production",
  components:{MyImageUpload,LoadMore,ShowBigImage},
  data: () => ({
    baseUrl:baseUrl,
    imgPrefixUrl:imgPrefixUrl,
    like: true,
    subscribed: true,
    collected: false,
    model: 0,
    imgOverlay: false,
    imgSrc:'',
    newComment:false,
    loadingProductions:false,
    form: {
      pid:'',
      title: '',
      brand: '',
      brandName:'',
      type: '',
      size: '',
      price: '',
      usage: '',
      forSkin: [],
      pictures: [],
    },
    skinTypes:[],
    cps:[],
    searchSkinType:'',
    loading:true,
  }),
  methods: {
    addComment(){
      this.newComment = true
      let add = document.getElementById("comments")
      add.scrollIntoView()
    },
    loadMoreProduction(){
      this.loadingProductions = true;
      setTimeout( ()=>{
        this.loadingProductions = false
      },3000)
    },
    myNumberFormat,
    toUserInfo(uid){
      this.$router.push("/userInfo/"+uid)
    },
    showImage(src,raw=false){
      if (!raw){
        src = baseUrl+imgPrefixUrl+src;
      }
      this.imgSrc = src;
      this.imgOverlay=true;
    },
    getCPS(){
      let data = {fitSkins: this.searchSkinType}
      this.$http.post('production/listProduction', data).then(res => {
        this.cps = res.data.map(a=>{
          a.pictures = a.pictureList
          return a
        }).filter(a=>a.pid!==this.form.pid)
        printMsg(this.cps)
      }).catch(res => {
        this.$emit("toast",res.msg)
      })
    },
    getProductions() {
      let data = {pid:this.form.pid}
      this.$http.post('production/listProduction', data).then(res => {
        res.data = res.data[0]
        if (res.data.pictures){
          res.data.pictures = res.data.pictureList
        }
        if (res.data.forSkin){
          res.data.forSkin = res.data.forSkin.split(",")
        }
        this.searchSkinType = res.data.forSkin
        printMsg(this.skinTypes.filter(a=>res.data.forSkin.indexOf(a.value)!==-1))
        res.data.forSkin = this.skinTypes.filter(a=>res.data.forSkin.indexOf(a.value)!==-1)
        res.data.forSkin = res.data.forSkin.map(a=>a.valueName).join(' ')
        printMsg(res.data.forSkin)
        simpleCopy(res.data,this.form)
        this.loading=false
        this.getCPS()
      }).catch(res => {
        this.$emit("toast",res.msg)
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
  },
  mounted() {
    this.getKeyValues('skinType', 'skinTypes')
  },
  beforeMount() {
    this.form.pid = this.$route.params.pid
    this.getProductions()
  },
  //监控pid变化手动更新页面内容
  watch:{
    '$route':{
      handler(){
        this.form.pid = this.$route.params.pid
        this.loading=true
        this.getProductions()
      },
      deep:true
    }
  }
}
</script>

<style scoped>

</style>
