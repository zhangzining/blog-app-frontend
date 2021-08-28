<template>
  <v-container class="mt-0 pt-0 mb-15">
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        收藏的产品
      </v-subheader>
      <v-list-item
          v-if="productions.length"
          :key="item.name"
          v-for="(item, index) in productions"
      >
        <v-list-item-avatar size="50" rounded>
          <v-img :src="item.image"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.name}}</v-list-item-title>
          <v-list-item-subtitle>{{item.subscribes}}个关注 {{item.favourites}}次收藏 {{item.comments}}条评论</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-card-subtitle v-else>还没有收藏的产品哦</v-card-subtitle>

      <v-card-subtitle class="text-center py-1 main-color" @click="loadMoreProduction" v-if="!loadingProductions">加载更多</v-card-subtitle>
      <v-progress-circular v-else
          class="d-block py-1 mx-auto"
          indeterminate
          color="primary"
                           size="30"
      ></v-progress-circular>
    </v-list>
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        收藏的文章
      </v-subheader>
      <v-list-item
          v-if="articles.length"
          :key="item.title"
          v-for="(item, index) in articles"
      >
        <v-list-item-avatar size="50" rounded>
          <v-img :src="item.image"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.title}}</v-list-item-title>
          <v-list-item-subtitle>{{item.subscribes}}个关注 {{item.favourites}}次收藏 {{item.comments}}条评论</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-else>还没有收藏的文章哦</v-card-subtitle>
    </v-list>
  </v-container>
</template>

<script>
export default {
  name: "Favourites",
  data: () => ({
    articles: [
      {title:'斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10},
      {title:'1斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10},
      {title:'2斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10},
      {title:'3斑斑驳驳',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10},
    ],
    productions:[
      {
        name:'1海飞丝',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10
      },{
        name:'2海飞丝',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10
      },{
        name:'3海飞丝',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10
      },{
        name:'4海飞丝',image:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:10,favourites:10,comments:10
      },
    ],
    loadingProductions:false,
    loadingArticles:false,
  }),
  methods: {
    loadMoreProduction:function(){
      this.loadingProductions = true;
      setTimeout( ()=>{
        this.loadingProductions = false
      },3000)
    }
  },
  mounted() {


  }
}
</script>

<style scoped>

</style>
