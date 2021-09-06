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
          妆典账号
        </div>
      </v-col>
      <v-col cols="4" class="text-right pr-0">
        <v-btn icon @click="commit" >
          <v-icon color="primary" size="30">mdi-check</v-icon>
        </v-btn>
      </v-col>
    </v-app-bar>
    <v-container class="mt-15 pa-0">
      <v-row justify="center" class="mt-5">
        <v-col cols="12" class="py-0">
          <v-list>
            <!--        头像-->
            <v-list-item>
              <v-list-item-content>
                <v-row no-gutters align="center">
                  <v-col cols="auto">
                    头像
                  </v-col>
                  <v-col cols="auto" class="ml-auto" @click="overlay=true">
                    <v-avatar size="85" color="grey lighten-3">
                      <img
                          :src="getAvatarPath"
                      >
                    </v-avatar>
                  </v-col>
                </v-row>
              </v-list-item-content>

            </v-list-item>
            <!--        昵称-->
            <v-list-group>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-row>
                    <v-col cols="auto">昵称</v-col>
                    <v-col cols="auto" class="ml-auto">{{ getNickname }}</v-col>
                  </v-row>
                </v-list-item-content>
              </template>

              <v-list-item>
                <v-list-item-content>
                  <v-text-field
                      label="修改昵称"
                      counter="25"
                      v-model="modifyingData.nickname"
                  >
                  </v-text-field>
                </v-list-item-content>
              </v-list-item>
            </v-list-group>
            <!--        个性签名-->
            <v-list-group>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-row class="full-width">
                    <v-col cols="4">个性签名</v-col>
                    <v-col cols="8" class="text-right text-truncate">{{ getDescription }}</v-col>
                  </v-row>
                </v-list-item-content>
              </template>

              <v-list-item>
                <v-list-item-content>
                  <v-textarea
                      label="个性签名"
                      counter="50"
                      auto-grow
                      v-model="modifyingData.description"
                  ></v-textarea>
                </v-list-item-content>
              </v-list-item>
            </v-list-group>
            <!--        性别-->
            <v-list-group>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-row>
                    <v-col cols="auto">性别</v-col>
                    <v-col cols="auto" class="ml-auto">{{ getGender }}</v-col>
                  </v-row>
                </v-list-item-content>
              </template>

              <v-list-item>
                <v-list-item-content>
                  <v-row justify="center">
                    <v-col cols="auto" class="mr-10">
                      <v-avatar size="55" :color="modifyingData.gender==='0'?'primary':'grey lighten-2'"
                                @click="modifyingData.gender='0'">
                        <span class="white--text">男</span>
                      </v-avatar>
                    </v-col>
                    <v-col cols="auto">
                      <v-avatar size="55" :color="modifyingData.gender==='1'?'pink accent-1':'grey lighten-2'"
                                @click="modifyingData.gender='1'">
                        <span class="white--text">女</span>
                      </v-avatar>
                    </v-col>

                  </v-row>
                </v-list-item-content>
              </v-list-item>
            </v-list-group>
            <!--        出生年月-->
            <v-list-group>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-row>
                    <v-col cols="auto">出生年月</v-col>
                    <v-col cols="auto" class="ml-auto">{{ modifyingData.birthday === '' ? '未设置' : modifyingData.birthday }}</v-col>
                  </v-row>
                </v-list-item-content>
              </template>
              <v-list-item>
                <v-container>
                  <v-row justify="center" class="mt-0">
                    <v-date-picker v-model="modifyingData.birthday" no-title
                                   :month-format="monthFormat"
                                   :weekday-format="weekdayFormat"
                                   :header-date-format="headerDateFormat"
                                   :color="modifyingData.gender===1?'pink accent-1':'primary'"
                                   class="border-1px-grey mb-4"
                    ></v-date-picker>
                  </v-row>

                </v-container>
              </v-list-item>
            </v-list-group>

          </v-list>
        </v-col>
      </v-row>
    </v-container>

    <v-overlay :value="overlay">
      <v-container class="mt-15" style="width: 250px;">
        <v-row v-show="imgSrc">
          <v-col class="pa-0">
            <img :src="imgSrc" id="imageCrop" ref="imageCrop" style="max-width: 250px">
          </v-col>
        </v-row>
        <v-row v-show="!imgSrc" justify="center">
          <image-uploader
              :autoRotate=true
              :preview=false
              :className="['fileinput']"
              outputFormat="verbose"
              :capture="false"
              accept="image/*"
              @input="setImage"
          >
            <label for="fileInput" slot="upload-label">
              <v-card :width="picScale" :height="picScale" class="d-flex flex-column align-center justify-center" light>
                <v-icon class="d-block" size="40">
                  mdi-plus
                </v-icon>
              </v-card>
            </label>
          </image-uploader>
        </v-row>
        <v-row justify="center">
          <v-col cols="auto">
            <v-btn color="lighten-4" light @click="cancelImage">
              取消
            </v-btn>
          </v-col>
          <v-col cols="auto">
            <v-btn color="primary" @click="submitImage">
              确定
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-overlay>

  </v-main>

</template>

<script>
import {imageSize} from "../myConfig"
import {simpleCopy} from "../util/util";
import Cropper from "cropperjs"
import 'cropperjs/dist/cropper.css'
import ImageUploader from 'vue-image-upload-resize'

export default {
  name: "Account",
  components: {
    ImageUploader
  },
  data: () => ({
    modifyingData:{
      birthday: '',
      gender: '',
      nickname: '',
      avatarPath: '',
      description:'',
    },
    overlay: false,
    imageSize: imageSize,
    picScale: 150,
    imgSrc: '',
    cropper: '',
  }),
  methods: {
    monthFormat(a) {
      return a.split('-')[1].replace('0', '') + '月'
    },
    weekdayFormat(a) {
      let week = ['日', '一', '二', '三', '四', '五', '六']
      let b = parseInt(a.split('-')[2]) - 15
      return week[b]
    },
    headerDateFormat(a) {
      let b = a.split('-')
      if (b.length === 2) {
        return `${b[0]}年${b[1]}月`
      } else {
        return `${b[0]}年`
      }
    },
    setImage: function (output) {
      this.imgSrc = output.dataUrl
      console.log(output)
      this.cropper = new Cropper(this.$refs.imageCrop, {
        aspectRatio: 1,
        viewMode: 1,
        background: false,
        zoomable: true,
        autoCropArea: 1,
      })
      this.cropper.replace(this.imgSrc)
    },
    submitImage: function () {
      //对图片压缩处理
      if (this.cropper){
        this.imgSrc = this.cropper.getCroppedCanvas({height:100,width:100}).toDataURL("image/jpeg",0.9)
        console.log(this.imgSrc)
        // todo commit upload


      }else{
        this.overlay = false
      }
    },
    cancelImage: function () {
      this.cropper = undefined
      this.overlay = false
      this.imgSrc = ''
    },
    commit(){
      // todo commit update
    }

  },
  computed: {
    getGender() {
      if (this.modifyingData.gender === '0') return '男'
      if (this.modifyingData.gender === '1') return '女'
      return '未设置'
    },
    getNickname(){
      return this.modifyingData.nickname === '' ? '未设置' : this.modifyingData.nickname
    },
    getDescription(){
      return this.modifyingData.description === '' ? '未设置' : this.modifyingData.description
    },
    getAvatarPath(){
      return this.$store.getters.getAvatar
    }
  },
  mounted() {
    simpleCopy(this.$store.state, this.modifyingData)
  }
}
</script>

<style scoped>

</style>


