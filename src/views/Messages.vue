<template>
  <v-main class="full-height">
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="3" class="text-left pl-0">
            <v-btn icon @click="$router.back()" class="ml-n3" >
              <v-icon color="lighten-1" >mdi-arrow-left</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="6">
            <div class="mt-3">
              消息列表
            </div>
          </v-col>
          <v-col cols="3" class="text-right pr-0 pt-5">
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
                  <v-list-item-title>已读全部</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <v-container class="mt-15">
      <v-row justify="center" v-for="i in 10" :key="i">
        <v-col cols="12" class="text-center pb-0">
          <div class="text-caption lighten-2">2021-12-1</div>
        </v-col>
        <v-col cols="12" @click="$router.push(`/message/${i}`)">
          <v-card>

            <v-card-title class="text-body-1 mb-2">
              <v-badge
                  color="red"
                  dot
                  :value="false"
              >
                系统消息
              </v-badge>
            </v-card-title>

            <v-card-subtitle style="height: 3rem;text-overflow: ellipsis" class="overflow-hidden" v-html="messageContent">

            </v-card-subtitle>
          </v-card>
        </v-col>

      </v-row>
      <load-more :loading="loadingMessages" @onLoadMore="loadMoreMessages"></load-more>
    </v-container>
  </v-main>
</template>

<script>
import LoadMore from "../components/LoadMore";
export default {
  name: "Messages",
  components:{LoadMore},
  data:()=>({
    loadingMessages:false,
    messageContent:"<p><a href=\"/sadfasd/asdf\" rel=\"noopener noreferrer\" target=\"_blank\">sffa e</a>fd  f阿斯顿发斯蒂芬阿萨德佛拉砂石的接口萨克家里的饭那圣诞节快乐奇偶暗示打法鸡媕娿领福卡嗯啊十多年你拉屎的念佛爱谁法鸡人聚集了来维护费了</p>"
  }),
  mounted() {
    let reg = /<a href="(.*?)".*?>(.*?)<\/a>/
    let res = reg.exec(this.messageContent)
    console.log(reg.exec(this.messageContent))
    this.messageContent=this.messageContent.replace(res[0],`<a href="${res[1]}">${res[2]}</a>`)
    console.log(this.messageContent)
  },
  methods:{
    loadMoreMessages(){
      this.loadingMessages = true;
      setTimeout( ()=>{
        this.loadingMessages = false
      },3000)
    }
  }
}
</script>

<style scoped>

</style>
