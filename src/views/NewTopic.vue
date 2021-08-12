<template>
  <v-main>
    <v-app-bar
        class="pt-1"
        flat
        fixed
        align="center"
        height="60px"
        color="secondary"
    >

      <v-btn icon @click="$router.back()">
        <v-icon color="lighten-1">mdi-arrow-left</v-icon>
      </v-btn>
      <v-card-title>
        新建话题
      </v-card-title>
      <v-btn icon class="ml-auto">
        <v-icon color="lighten-1" size="30">mdi-check</v-icon>
      </v-btn>

    </v-app-bar>
    <v-container class="mt-15">
      <v-row>
        <v-col class="py-0">
          <v-text-field
              label="标题"
              hint="不超过20字"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="py-0">
          <v-combobox
              v-model="chips"
              chips
              clearable
              label="添加标签"
              multiple
              counter="5"
          >
            <template v-slot:selection="{ attrs, item, select, selected }">
              <v-chip
                  small
                  v-bind="attrs"
                  :input-value="selected"
                  close
                  @click="select"
                  @click:close="remove(item)"
              >
                {{ item }}
              </v-chip>
            </template>
          </v-combobox>
        </v-col>
      </v-row>
    </v-container>
<v-container class="text-center">
  <image-uploader
      :preview="true"
      :maxWidth="150"
      :maxHeight="150"
      :quality="0.7"
      :className="['fileinput', { 'fileinput--loaded': hasImage }]"
      capture="environment"
      :debug="1"
      doNotResize="gif"
      accept="mage/*"
      :autoRotate="true"
      outputFormat="verbose"
      @input="setImage"
  >
    <label for="fileInput" slot="upload-label">
      <v-icon size="50" color="grey lighting-1" class="d-block">
        mdi-camera
      </v-icon>
      <span class="upload-caption">{{
          hasImage ? "替换" : "点击上传图片"
        }}</span>
    </label>
  </image-uploader>
</v-container>


  </v-main>
</template>

<script>
import ImageUploader from 'vue-image-upload-resize'

export default {
  name: "newTopic",
  data:()=>({
    chips:['asdfasdf','asdf'],
    hasImage:'',
    image: ''

  }),
  methods:{
    setImage: function(file) {
      this.hasImage = true;
      this.image = file;
      console.log('file', file)
    },
    remove (item) {
      this.chips.splice(this.chips.indexOf(item), 1)
      this.chips = [...this.chips]
    },
  },
  components: {
    ImageUploader
  },
}
</script>

<style scoped>
#fileInput {
  display: none;
}

</style>
