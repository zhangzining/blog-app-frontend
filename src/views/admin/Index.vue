<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card-title>欢迎使用 乐乐学习通 后台管理系统</v-card-title>
        <v-card-title>点击左侧菜单栏进入管理页面</v-card-title>
        <v-card-title>
        <a class="v-card--link" target="_blank" href="https://materialdesignicons.com/">Material Design Icons</a>
        </v-card-title>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import {printMsg} from "../../util/util";

export default {
  name: "Index",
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

</style>
