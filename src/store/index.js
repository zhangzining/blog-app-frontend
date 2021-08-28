import Vue from 'vue'
import Vuex from 'vuex'
import {levels} from "../util/skinTestQuestions";

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    token: '',
    username: '',
    nickname: 'zzzzn',
    gender: '1',
    birthday:'1999-09-03',
    rank: '',
    status: '',
    uid: '',
    remember: '',
    avatarpath: '',
    avatarcolor: '',
    email: '',
    description: '',
    scores:[44,60,40,74]
  },
  mutations: {
    setToken(state, token) {
      state.token = token
    },
    setAvatar(state, data) {
      state.avatarpath = data.filepath
      state.avatarcolor = data.color
    },
    getCachedToken(state) {
      state.token = window.localStorage.getItem("token") ? window.localStorage.getItem("token") : state.token
    },
    init(state, data) {
      state.nickname = data.nickname
      state.username = data.username
      state.gender = data.gender
      state.rank = data.rank
      state.status = data.status
      state.uid = data.uid
      state.createtime = data.createtime
      state.token = data.token
      state.avatarcolor = data.avatarcolor
      state.avatarpath = data.avatarpath
      state.description = data.description?data.description:''
      state.email = data.email?data.email:''
    },
    setRemember(state, bool) {
      state.remember = bool
      if (bool) {
        window.localStorage.setItem("token", state.token)
      } else {
        window.localStorage.removeItem("token")
      }
    },
    quit(state) {
      state.nickname = ''
      state.username = ''
      state.gender = ''
      state.rank = ''
      state.status = ''
      state.uid = ''
      state.createtime = ''
      state.token = ''
      state.email = ''
      state.gender = '0'
      state.description = ''
      window.localStorage.removeItem("token")
    },
    setScore(state,scores){
      state.scores = scores
    }
  },
  getters: {
    hasLogin: (state) => {
      return state.token !== '' && state.username !== ''
    },
    hasProfile:(state)=>{
      return state.email !== '' && state.gender !== 0
    },
    getScores:(state)=>{
      if (state.scores){
        let nodes = []
        for (let i = 0; i < state.scores.length; i++) {
          for (let j = 0; j < levels[i].length; j++) {
            if (state.scores[i] <= levels[i][j].level){
              nodes[i] = levels[i][j]
              break
            }
          }
        }
        return nodes
      }else{
        return undefined
      }
    },

  },


  actions: {},
  modules: {}
})
