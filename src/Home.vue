<template>
  <body id="iun2">
  <div id="i8th">
    <h2 id="ie0j">Это Example-page
    </h2>
    <a href="/editor"><p id="i1s7">перейди в /editor чтобы создать дизайн
    </p></a>
  </div>
</body>
</template>

<script setup>  
</script>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
}
#i8th{
  min-height:50px;
  display:flex;
  height:100vh;
  width:100vw;
  background-color:#2f2e2e;
  flex-direction:column;
  justify-content:center;
  align-items:center;
}
#i1s7{
  font-family:Trebuchet MS, Helvetica, sans-serif;
  font-weight:300;
  font-size:150%;
  letter-spacing:0px;
  color:#42b883;
  text-align:center;
  margin:0% 0px 0px 0px;
  transition: all 0.2s ease;
  font-weight: 600;
  background: linear-gradient(90deg, #42b883, #35495e, #42b883);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 3s linear infinite;
  cursor: pointer;
  transition: transform 0.2s ease;
}
#i1s7:hover {
  transform: scale(1.05);
}
@keyframes gradientFlow {
  to {
    background-position: 200% center;
  }
}
#ie0j{
  font-family:Trebuchet MS, Helvetica, sans-serif;
  color:white;
  letter-spacing:2%;
  font-size:225%;
}
</style>