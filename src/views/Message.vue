<template>
  <v-main class="full-height">
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
    >
      <v-col cols="2" class="text-left pl-0">
        <v-btn icon @click="$router.back()" class=" justify-start">
          <v-icon color="lighten-1">mdi-arrow-left</v-icon>
        </v-btn>
      </v-col>
      <v-col cols="8">
        <div class="text-center">
          消息详情
        </div>
      </v-col>
      <v-col cols="2" class="pr-0 text-right">
      </v-col>
    </v-app-bar>

    <v-container class="mt-15">
      <!--      头像-->
      <v-row>
        <v-col cols="2">
          <v-avatar @click="showImage('https://picsum.photos/id/11/500/300',true)">
            <v-img src="@/assets/avatar.svg"></v-img>
          </v-avatar>
        </v-col>
        <v-col cols="10">
          <v-row class="pt-2">
            <v-col cols="12" class="pb-0 pt-1">
              <span class="text-subtitle-1 text-truncate">用户名</span>
            </v-col>
            <v-col cols="12" class="text-caption py-0">
              热爱105度的你
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <!--      内容-->
      <v-row>
        <v-col v-html="content" style="text-align: justify">

        </v-col>
      </v-row>
      <v-divider class="my-2"></v-divider>
      <!--      时间-->
      <v-row>
        <v-col cols="12">
          <div class="text-caption text-right">2012-12-12</div>
        </v-col>
      </v-row>
    </v-container>

    <!--    展示大图-->
    <show-big-image :show="imgOverlay" @dismiss="imgOverlay=false" :src="imgSrc"></show-big-image>
  </v-main>
</template>

<script>
import ShowBigImage from "../components/ShowBigImage";
import {baseUrl, imgPrefixUrl} from "../myConfig";
export default {
  name: "Message",
  components:{ShowBigImage},
  data:()=>({
    content:'<p>关注了你</p>',
    imgOverlay: false,
    imgSrc:'',

  }),
  methods:{
    showImage(src,raw=false){
      if (!raw){
        src = baseUrl+imgPrefixUrl+src;
      }
      this.imgSrc = src;
      this.imgOverlay=true;
    }
  }
}
</script>

<style scoped>

</style>
