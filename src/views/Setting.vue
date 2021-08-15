<template>
  <v-main class="full-height">
<!--    <v-app-bar-->
<!--        flat-->
<!--        fixed-->
<!--        align="center"-->
<!--        height="60px"-->
<!--    >-->
<!--      <v-btn icon @click="$router.back()">-->
<!--        <v-icon color="lighten-1">mdi-arrow-left</v-icon>-->
<!--      </v-btn>-->
<!--      <div class="mx-auto pr-9">-->
<!--        设置-->
<!--      </div>-->
<!--    </v-app-bar>-->
    <v-container class="full-height">
      <v-row class="full-height">
        <v-col cols="auto" class="full-height">
          <div class="full-height" style="background-color: #B26AFC;" :class="width?'big':'small'">

          </div>
        </v-col>
        <v-col class="full-height">
          <div class="full-height" style="background-color: #c99bff">
            <v-btn @click="width=true">增大</v-btn>
            <v-btn @click="width=false">缩小</v-btn>
          </div>
        </v-col>
      </v-row>

    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "Setting",
  data:()=>({
    width:true,
  })
}
</script>

<style scoped>

.big{
  width: 300px;
  transition: 0.3s;
}
.small{
  width: 100px;
  transition: 0.3s;
}


</style>
