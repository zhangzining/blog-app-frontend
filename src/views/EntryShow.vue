<template>
  <div class="entry_whole_bg entry_whole_div">
    <div class="entry_index_bgimg"></div>
    <div class="entry_index_bglogo"></div>

  </div>
</template>

<script>
export default {
  name: "EntryShow",
  mounted() {
    setTimeout(() => {
      this.$router.replace("/open")
    }, 2000)

    // window.open ('index.html', 'newwindow', 'top=0, left=0, toolbar=no, menubar=no, scrollbars=no, resizable=no,location=no, status=no')

  }
}
</script>

<style scoped>
.entry_whole_bg {
  background-image: linear-gradient(#ca90fe, #d9b5ff);
}

.entry_whole_div {
  height: 100%;
  width: 100%;
}

.entry_index_bgimg {
  position: absolute;
  background-image: url("../assets/index.png");
  height: 144px;
  width: 144px;
  left: 50%;
  top: 50%;
  margin-left: -72px;
  margin-top: -72px;
}

.entry_index_bglogo {
  position: absolute;
  background-image: url("../assets/index-logo.png");
  height: 104px;
  width: 104px;
  left: 50%;
  bottom: 10%;
  margin-left: -52px;
  margin-top: -52px;

}

</style>
