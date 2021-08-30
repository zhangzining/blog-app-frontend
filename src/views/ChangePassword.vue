<template>
  <v-main class="full-height">
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
    >
      <v-col cols="4" class="text-left pl-0">
        <v-btn icon @click="$router.back()" class=" justify-start">
          <v-icon color="lighten-1">mdi-arrow-left</v-icon>
        </v-btn>
      </v-col>
      <v-col cols="4">
        <div class="pa-auto">
          修改密码
        </div>
      </v-col>
      <v-col cols="4" class="text-right pr-0">
        <v-btn icon @click="commit" >
          <v-icon color="primary" size="30">mdi-check</v-icon>
        </v-btn>
      </v-col>
    </v-app-bar>
    <v-container class="mt-15">
      <v-row justify="center" class="mt-5">
        <v-col cols="12" class="">
          <v-text-field class="py-0"
                        placeholder="请输入旧密码"
                        label="旧密码"
                        v-model="form.oldPassword"
                        :type="form.oldEye?'input':'password'"
          >
            <template v-slot:append-outer>
              <v-btn icon>
                <v-icon size="30" v-if="form.oldEye" @click="form.oldEye=false">mdi-eye-outline</v-icon>
                <v-icon size="30" v-else  @click="form.oldEye=true">mdi-eye-off-outline</v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>
        <v-col cols="12" class="mt-0">
          <v-text-field class="py-0"
                        placeholder="请输入新密码"
                        label="新密码"
                        v-model="form.newPassword"
                        :type="form.newEye?'input':'password'"
          >
            <template v-slot:append-outer>
              <v-btn icon>
                <v-icon size="30" v-if="form.newEye" @click="form.newEye=false">mdi-eye-outline</v-icon>
                <v-icon size="30" v-else  @click="form.newEye=true">mdi-eye-off-outline</v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>
        <v-col cols="12" class="mt-0">
          <v-text-field class="py-0"
                        placeholder="请输入新密码"
                        label="再次确认新密码"
                        v-model="form.confirmPassword"
                        :type="form.confirmEye?'input':'password'"
          >
            <template v-slot:append-outer>
              <v-btn icon>
                <v-icon size="30" v-if="form.confirmEye" @click="form.confirmEye=false">mdi-eye-outline</v-icon>
                <v-icon size="30" v-else  @click="form.confirmEye=true">mdi-eye-off-outline</v-icon>
              </v-btn>
            </template>
          </v-text-field>
        </v-col>

      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "ChangePassword",
  data:()=>({
    form:{
      oldPassword:'',
      oldEye:false,
      newPassword:'',
      newEye:false,
      confirmPassword:'',
      confirmEye:false
    },
  }),
  methods:{
    commit(){

    }
  }
}
</script>

<style scoped>

</style>
