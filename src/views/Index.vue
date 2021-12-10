<template>
  <v-main>
    <v-app-bar
        flat
        fixed
        align="center"
        style="background-image:linear-gradient(#B26AFC,#c99bff);"
        height="60px"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="1" class="text-left px-0">
            <v-btn icon class="ml-n3" >
              <v-icon color="white">mdi-barcode-scan</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="10" class="">
            <v-chip color="white" class="full-width mt-2" to="/home/discover" replace>
              <v-icon size="20">mdi-magnify</v-icon>
              &nbsp;搜索
            </v-chip>
          </v-col>
          <v-col cols="1" class="text-right px-0">
            <v-btn icon to="/messages" class="ml-n2">
              <v-badge
                  color="red"
                  :value="unreadMessageCount"
                  :content="unreadMessageCount"
                  offset-x="10"
                  offset-y="10"
              >
                <v-icon color="white" >mdi-message-text-outline</v-icon>
              </v-badge>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
      <v-container class="carousel-bg pt-15 pb-1">
      <v-carousel
          :continuous="true"
          cycle
          :show-arrows="false"
          hide-delimiter-background
          delimiter-icon="mdi-square-medium"
          height="220"
          interval="4000"
          v-model="model"
      >
        <v-carousel-item
            :key="i"  v-for="i in 5"
        >
          <v-card width="100%" height="100%" color="grey lighten-4">
            <v-img src="https://picsum.photos/1920/1080?random" height="100%">
              <template v-slot:placeholder>
                <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                >
                  <v-progress-circular
                      indeterminate
                      color="primary"
                  ></v-progress-circular>
                </v-row>
              </template>

            </v-img>
          </v-card>

        </v-carousel-item>
        <v-carousel-item
            key="6"
        >
          <h1>asdfasdfasdfasdf</h1>
          <h1>asdfasdfasdfasdf</h1>
          <h1>asdfasdfasdfasdf</h1>
          <h1>asdfasdfasdfasdf</h1>
          <h1>asdfasdfasdfasdf</h1>
          <h1>asdfasdfasdfasdf</h1>
        </v-carousel-item>
      </v-carousel>
      </v-container>
    <v-container class="pt-0">
      <v-card-title class="py-2">为你推荐</v-card-title>
      <v-divider></v-divider>
      <v-row  v-for="j in 10" :key="j" class="my-2">
        <v-col cols="12">
          <v-card >
            <v-row >

              <v-col cols="4" class="py-0 pr-1">
                <v-img  class="py-0 full-width full-height radius-4"
                    src="https://cdn.vuetifyjs.com/images/cards/cooking.png"
                ></v-img>
              </v-col>
              <v-col cols="8" class="py-0 pl-2 pr-4">
                <p  class="text-truncate text-no-wrap pt-1 ma-0 text-subtitle-1">你好你好你好</p>
                <p  class="text-truncate text-no-wrap text-subtitle-2 mb-1">content后爱吃爱喝欧海瑟偶发事件打法鸡阿二环路覅aefjaejfkfajdf及饿哦附件阿瑟封</p>

                <v-card-text class="pa-0">
                  <v-row
                      align="center"
                      class="mx-0"
                  >
                    <v-rating
                        :value="4.5"
                        color="amber"
                        dense
                        half-increments
                        readonly
                        size="14"
                    ></v-rating>

                    <v-col cols="auto" class="ml-auto ">
                      <div class="grey--text ms-4">
                        4.5 (413)
                      </div>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
import {printMsg} from "../util/util";

export default {
  name: "Index.vue",
  data: () => ({
    model: 0,
    colors: [
      'primary',
      'secondary',
      'yellow darken-2',
      'red',
      'orange',
    ],
    unreadMessageCount:0
  }),
  methods:{
    getUnreadCount(){
      let data = {
        toUid: this.$store.state.uid
      }
      this.$http.post('message/listUnreadMessageCount',data).then(res => {
        if (res.data){
          this.unreadMessageCount = parseInt(res.data)
        }
      }).catch(res => {
        this.$emit("toast", res.msg)
      })
    }
  },

  beforeMount() {
    printMsg(this.$route,this)
    if (this.$route.query.redirect){
      this.$router.push(this.$route.query.redirect)
    }else{
      this.getUnreadCount()
    }
  }
}
</script>

<style scoped>
.carousel-bg {
  background-color: #c99bff;
}
</style>
