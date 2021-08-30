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
          修改手机号
        </div>
      </v-col>
      <v-col cols="4" class="text-right pr-0">
        <v-btn icon @click="commit">
          <v-icon color="primary" size="30">mdi-check</v-icon>
        </v-btn>
      </v-col>
    </v-app-bar>
    <v-container class="mt-15">
      <v-row justify="center" class="mt-5">
        <v-col cols="12" class="">
          <v-text-field class="py-0"
                        placeholder="请输入手机号"
                        label="手机号"
                        v-model="form.phone"
                        @input="onChangePhone"
          >
          </v-text-field>
        </v-col>
        <v-col cols="12" class="py-0">
          <v-text-field class="py-0"
                        label="验证码"
                        placeholder="请输入验证码"
                        v-model="form.verifyCode"
          >
            <template v-slot:append>
              <v-chip v-if="isFetching">
                <v-progress-circular
                    class="d-block px-9"
                    indeterminate
                    color="primary"
                    size="18"
                ></v-progress-circular>
              </v-chip>
              <v-chip v-else :disabled="!canFetchVerifyCode" @click="fetchVerifyCode">
                获取验证码
              </v-chip>

            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "ChangePhone",
  data:()=>({
    form:{
      phone:'',
      verifyCode:''
    },
    canFetchVerifyCode:false,
    isFetching:false
  }),
  methods:{
    fetchVerifyCode(){
      this.isFetching = true
      setTimeout( ()=>{
        this.isFetching = false
      },3000)
    },
    commit(){

    },
    onChangePhone(){
      this.canFetchVerifyCode = /^1[3-9]?[0-9]{10}$/.test(this.form.phone)
    }
  }
}
</script>

<style scoped>

</style>
