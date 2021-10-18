<template>
  <v-container class="mb-15">
    <!--      添加评论-->
    <v-row v-if="showAddComment">
      <v-col cols="12">
        <v-card>
          <v-row class="px-4">
            <v-col cols="auto">
              <span class="text-subtitle-1">添加评论</span>
            </v-col>
            <v-col cols="auto" class="ml-auto">
              <v-btn small @click="$emit('closeAddComment')">取消</v-btn>
              <v-btn small color="primary" class="ml-1" @click="doCommitComment()">确定</v-btn>
            </v-col>
          </v-row>
          <v-card-text class="pb-0">
            <v-textarea
                ref="content"
                outlined
                auto-grow
                counter="100"
                :rules="[rules.required,rules.maxLength(100)]"
                v-model="newCommentContentRaw"
            ></v-textarea>

          </v-card-text>
          <v-card-actions v-if="commentType==='production'" class="pt-0 px-4">
            打个分吧：
            <v-spacer></v-spacer>
            <span class="grey--text text-caption mr-2">
              ({{ newCommentForm.score }})
            </span>
            <v-rating
                background-color="yellow accent-4"
                color="yellow accent-4"
                dense
                half-increments
                hover
                v-model="newCommentForm.score"
                size="18">
            </v-rating>
          </v-card-actions>
          <v-card-text class="pt-0">
            <my-image-upload :image-size="imageSize" @onUpdate="setImg" ref="uploader">

            </my-image-upload>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <!--      用户评论-->
    <v-row v-for="item in comments" :key="item.cid">
      <v-col cols="2" class="text-center">
        <v-avatar>
          <v-img v-if="getAvatarPath(item.avatar)" :src="getAvatarPath(item.avatar)"></v-img>
        </v-avatar>
      </v-col>
      <v-col cols="10">
        <v-row>
          <v-col cols="8" class="pb-0 pt-1">
            <span class="text-subtitle-1">{{ item.nickname }}</span>
          </v-col>
          <!--            菜单按钮-->
          <v-col cols="4" class="pb-0 pt-1 text-right">
            <v-menu offset-y>
              <template v-slot:activator="{ on, attrs }">
                <v-btn
                    small
                    icon
                    v-bind="attrs"
                    v-on="on"
                >
                  <v-icon class="lighten-4">mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list dense>
                <v-list-item dense>
                  <v-list-item-title>举报</v-list-item-title>
                </v-list-item>
                <v-list-item dense>
                  <v-list-item-title>删除</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-col>
          <v-col cols="12" class="text-caption py-0">
            {{ item.description }}
          </v-col>
          <v-col cols="12" class=" py-0"  v-if="commentType==='production'">
            <v-rating
                readonly
                background-color="yellow accent-4"
                color="yellow accent-4"
                dense
                half-increments
                hover
                :value="parseFloat(item.score)"
                size="18">

            </v-rating>
          </v-col>
          <v-col cols="12" class="py-2 text-subtitle-2">
            {{ item.content }}
          </v-col>
          <v-col cols="6" class="py-0 text-caption">
            {{ item.createTime }}
          </v-col>
          <v-col cols="6" class="py-0 text-caption text-right">
            <v-icon color="primary" v-if="subscribed">mdi-thumb-up</v-icon>
            <v-icon v-else>mdi-thumb-up-outline</v-icon>
            10
            <v-icon class="ml-3" color="primary" v-if="subscribed">mdi-heart</v-icon>
            <v-icon class="ml-3" v-else>mdi-heart-outline</v-icon>
            10
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <load-more :loading="loadingComments" v-if="loadingMore" @onLoadMore="loadMoreComment"></load-more>
    <v-card-subtitle class="text-center pt-0" v-if="comments.length===0">来写一条评论吧~</v-card-subtitle>
    <loading :msg="committingMsg" v-if="committing"></loading>
  </v-container>
</template>

<script>
import Loading from "./Loading";
import MyImageUpload from "./MyImageUpload";
import LoadMore from "./LoadMore";
import ShowBigImage from "./ShowBigImage";
import {printMsg, rules, utf8_to_b64, b64_to_utf8, myDateFormat} from "../util/util";
import {baseUrl, imageSize, imgPrefixUrl} from "../myConfig";

export default {
  name: "Comments",
  components: {Loading, MyImageUpload, LoadMore, ShowBigImage},
  props:{
    showAddComment:{
      default:false,
      type:Boolean
    },
    commentType:{
      type:String,
      required:true,
      validator: function (value) {
        return ['production', 'article'].indexOf(value) !== -1
      }
    },
    id:{
      type:String,
      required: true
    }
  },

  data: () => ({
    imageSize: imageSize,
    rules: rules,
    newCommentContentRaw: '',
    newCommentForm: {
      aid: '',
      uid: '',
      content: '',
      score: 5,
      pics: [],
    },
    committingMsg: '正在提交...',
    committing: false,

    loadingComments: false,
    loadingMore: true,

    subscribed: true,

    page: 1,
    row: 10,

    comments: [],

  }),
  methods: {
    setImg(imgs) {
      this.newCommentForm.pics = imgs.new
      printMsg(imgs)
    },
    doCommitComment() {
      if (!this.$refs['content'].validate(true)) {
        return
      }
      this.newCommentForm.content = utf8_to_b64(this.newCommentContentRaw)
      this.committing = true
      // 上传图片
      if (this.newCommentForm.pics.length > 0) {
        let data = {base64Files: this.newCommentForm.pics}
        this.$http.post('file/saveImages', data).then(res => {
          printMsg(res)
          this.newCommentForm.pics = res.data.map(a => a.fileName).join(',')
          this.saveComment()
        }).catch(res => {
          this.committing = false
          this.$emit('toast', res.msg)
        })
      } else {
        this.saveComment()
      }

    },
    saveComment() {
      this.newCommentForm.aid = this.id
      this.newCommentForm.uid = this.$store.state.uid
      let data = this.newCommentForm
      this.$http.post('comment/addComment', data).then(res => {
        this.$emit('toast', "评论成功")
        // 清理内容
        this.committing = false
        this.$emit('closeAddComment')
        this.newCommentForm.content = ''
        this.newCommentForm.pics = []
        this.newCommentForm.score = 5
        this.newCommentContentRaw = ''
        this.$refs['uploader'].clear()
      }).catch(res => {
        this.committing = false
        this.$emit('toast', res.msg)
      })
    },

    loadMoreComment() {
      this.loadingComments = true;
      this.page += 1
      this.loadComments()
    },
    loadComments() {
      let data = {
        type: this.commentType,
        aid: this.id,
        page: 1,
        row: this.row * this.page
      }
      printMsg(this.row)
      printMsg(data)
      this.loadingMore = true
      this.$http.post('comment/listComment', data).then(res => {
        printMsg(res.data)
        if (res.data) {

          res.data = res.data.map(a => Object.assign(a, a.user))
          this.comments = res.data.map(a => {
            a.content = b64_to_utf8(a.content);
            a.createTime = myDateFormat(a.createTime);
            a.pics = a.pics.split(',')
            return a
          })
          if (res.total === this.comments.length) {
            this.loadingMore = false
          }
        }
        this.loadingMore = false
        this.loadingComments = false
      }).catch(res => {
        this.$emit('toast', res.msg)
      })
    },
    getAvatarPath(filename) {
      if (filename) {
        return baseUrl + imgPrefixUrl + filename
      } else {
        return ''
      }
    }
  },
  computed: {},
  beforeMount() {
    this.newCommentForm.type = this.commentType
    this.newCommentForm.aid = this.id

    this.loadComments()
  }

}
</script>

<style scoped>

</style>
