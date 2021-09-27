<template>
  <v-container>
    <v-row>
      <v-col>
        <v-toolbar flat color="secondary">
          <v-toolbar-title>新建产品</v-toolbar-title>
          <v-spacer></v-spacer>
        </v-toolbar>
      </v-col>
    </v-row>
    <v-form ref="form1" class="full-width px-3">
      <v-row>
        <v-col sm="4" cols="12">
          <v-text-field
              label="产品名称"
              v-model="form.title"
              :rules="[rules.required,rules.maxLength(40)]"
              :counter="40"
          ></v-text-field>
        </v-col>
        <v-col sm="4" cols="12">
          <v-select
              label="品牌"
              v-model="form.brand"
              :items="brands"
          ></v-select>
        </v-col>
        <v-col sm="4" cols="12">
          <v-select
              label="产品类型"
              v-model="form.type"
              :items="types"
          ></v-select>
        </v-col>
        <v-col sm="4" cols="12">
          <v-text-field
              label="产品规格"
              v-model="form.size"
              :rules="[rules.required,rules.maxLength(30)]"
              :counter="30"
          ></v-text-field>
        </v-col>
        <v-col sm="4" cols="12">
          <v-text-field
              label="产品参考价格"
              prefix="￥"
              type="number"
              v-model="form.price"
              :rules="[rules.required,rules.maxLength(20)]"
          ></v-text-field>
        </v-col>
        <v-col sm="4" cols="12">
          <v-select
              label="产品适合肤质"
              v-model="form.forSkin"
              multiple
              chips
              :items="skinTypes"
          ></v-select>

        </v-col>
        <v-col sm="4" cols="12">
          <v-textarea
              label="产品主要功效"
              v-model="form.usage"
              :rules="[rules.required,rules.maxLength(50)]"
              :counter="50"
          ></v-textarea>
        </v-col>
        <v-col sm="8" cols="12">
          <my-image-upload
            @onUpdate="onImgUpdate"
          >

          </my-image-upload>
        </v-col>

      </v-row>
    </v-form>
  </v-container>
</template>

<script>
import {rules} from "../../util/util";
import MyImageUpload from "../../components/MyImageUpload";

export default {
  name: "newProduction",
  components: {MyImageUpload},
  data:()=>({
    rules:rules,
    form:{
      title:'',
      brand:'',
      type:'',
      size:'',
      price:'',
      usage:'',
      forSkin:[],
      pictures:[],
    },
    skinTypes:[],
    types:[],
    brands:[],
    pictures: [],

  }),
  methods:{
    getKeyValues(key){
      let data = {
        key:key
      }
      this.$http.post('constant/listConstant', data).then(res => {
        return res.data
      }).catch(res => {
        return []
      })
    },
    onImgUpdate(imgs){
      console.log(imgs.length)
      this.form.forSkin = imgs
    }
  },
  mounted() {

  }
}
</script>

<style scoped>

</style>
