<template>
  <v-container>
    <v-row>
      <v-col cols="auto" class="pa-1" v-for="(imgBase64,i) in imageShow" :key="i">
        <v-card :height="picScale" :width="picScale" >
          <v-img :height="picScale" :width="picScale" :src="imgBase64" @click="showImg(imgBase64)">
            <v-icon color="red darken-2" @click.stop="removeImage(i)">
              mdi-close-circle-outline
            </v-icon>
          </v-img>
        </v-card>
      </v-col>
      <v-col cols="auto" class="pa-1"  v-if="imageShow.length<maxCount">
        <image-uploader
            :debug="1"
            :maxHeight="imageSize"
            :quality="0.9"
            :autoRotate=true
            :preview=false
            :className="['fileinput']"
            outputFormat="verbose"
            :capture="false"
            accept="image/*"
            @input="setImage"
        >
          <label for="fileInput" slot="upload-label">
            <v-card :width="picScale" :height="picScale" class="d-flex flex-column align-center justify-center">
              <v-icon class="d-block" size="40">
                mdi-plus
              </v-icon>
              <div class="text-caption">
                添加图片{{ imageShow.length }}/{{maxCount}}
              </div>

            </v-card>
          </label>
        </image-uploader>
      </v-col>
    </v-row>
    <show-big-image
      :show="showBigImg"
      :src="imgSrc"
      @dismiss="showBigImg =false"
    >

    </show-big-image>
  </v-container>
</template>

<script>
import ImageUploader from "vue-image-upload-resize"
import ShowBigImage from "./ShowBigImage";

export default {
  name: "MyImageUpload",
  components:{ShowBigImage, ImageUploader},
  props:{
    imageSize:{
      default:undefined,
      type:Number
    }
  },
  data:()=>({
    picScale: 95,

    imageShow: [],
    maxCount:5,
    showBigImg:false,
    imgSrc:'',
  }),
  watch:{
    imageShow:{
      handler(){this.onUpdate()},
      deep:true
    }
  },
  methods:{
    setImage: function (output) {
      this.imageShow.push(output.dataUrl)
      console.log(output)
    },
    removeImage: function (index) {
      this.imageShow.splice(index, 1)
    },
    showImg:function (img){
      this.showBigImg = true
      this.imgSrc = img
    },
    onUpdate:function (){
      this.$emit('onUpdate',this.imageShow)
    }
  }
}
</script>

<style scoped>

</style>
