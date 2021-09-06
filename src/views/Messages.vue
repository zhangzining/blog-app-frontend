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
          消息列表
        </div>
      </v-col>
      <v-col cols="2" class="pr-0 text-right">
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
              <v-list-item-title>已读全部</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-col>
    </v-app-bar>
    <v-container class="mt-15">
      <v-row justify="center">
        <v-col cols="12" class="text-center pb-0">
          <div class="text-caption lighten-2">2021-12-1</div>
        </v-col>
        <v-col cols="12">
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

            <v-card-subtitle>亲爱的用户你好，欢迎使用妆典，点击
              <router-link to="/setting/account">设置</router-link>
              进入设置页面设置头像昵称哦
            </v-card-subtitle>
          </v-card>
        </v-col>

      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "Messages"
}
</script>

<style scoped>

</style>
