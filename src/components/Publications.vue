<template>
  <v-container class="mt-0 pt-0 mb-15">
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        产品点评
      </v-subheader>


      <v-list-item
          v-if="reviews.length"
          :key="item.title"
          v-for="(item, index) in reviews"
      >
        <v-list-item-avatar size="50" rounded>
          <v-img :src="item.image"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.title}}</v-list-item-title>
          <v-list-item-subtitle>{{item.views}}次浏览 {{item.likes}}个点赞 {{item.favourites}}次关注</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-else>还没有写产品点评哦</v-card-subtitle>
    </v-list>
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        心得笔记
      </v-subheader>


      <v-list-item
          v-if="reviews.length"
          :key="item.title"
          v-for="(item, index) in articles"
      >
        <v-list-item-avatar size="50" rounded>
          <v-img :src="item.image"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.title}}</v-list-item-title>
          <v-list-item-subtitle>{{item.views}}次浏览 {{item.likes}}个点赞 {{item.favourites}}次关注</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-else>还没有写心得笔记哦</v-card-subtitle>
    </v-list>
  </v-container>
</template>

<script>
export default {
  name: "views",
  data: () => ({
    reviews: [
      {title:'斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:10,favourites:20},
      {title:'1斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:20,favourites:20},
      {title:'2斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:110,favourites:20},
      {title:'3斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:1120,favourites:20},
    ],
    articles: [
      {title:'斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:10,favourites:20},
      {title:'1斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:20,favourites:20},
      {title:'2斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:110,favourites:20},
      {title:'3斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",likes:5,views:1120,favourites:20},
    ]
  }),
  methods: {},
  mounted() {

  }
}
</script>

<style scoped>

</style>
