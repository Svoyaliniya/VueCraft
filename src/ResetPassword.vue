<template>
  <body id="imlt">
    <div id="iq97">
      <div id="iyvg">
        <img id="iece" src="https://via.placeholder.com/600x400?text=Image"/>  <!-- Logo -->
        <p style="font-size: 150%; margin: 2%"><strong>Change Youre Password</strong></p>
        <form id="i4lyh" @submit.prevent="resetPassword">
          <div id="iv0np">
            <label id="iyy6u">Email</label><br />
            <input
              type="email"
              name="email"
              placeholder="Type your email"
              id="ic51e"
              v-model="email"
            />
          </div>

          <div id="iytzy">
            <label id="iq6rk">New password</label><br />
            <input
              type="password"
              name="password"
              placeholder="Type your new password"
              id="i7v4n"
              v-model="newPassword"
            />
          </div>

          <div id="iytzy">
            <label id="iq6rk">Re-enter new password</label><br />
            <input
              type="password"
              name="password"
              placeholder="Re-enter your new password"
              id="i7v4n"
              v-model="repeatPassword"
            />
          </div>

          <div id="i5keq">
            <div id="ifhrz">
              <p id="iyd0p" title="Reset password" @click="goToLogin">
                <u>Sing in</u>
              </p>
            </div>
            <button id="iopdy" type="submit">Reset</button>
          </div>
        </form>
      </div>
    </div>
  </body>
</template>

<script setup>
    import { ref } from 'vue'
    import { useRouter } from 'vue-router'

    const router = useRouter()

    const email = ref('')
    const newPassword = ref('')
    const repeatPassword = ref('')

    async function resetPassword() {
      if (newPassword.value !== repeatPassword.value) {
        alert('The passwords dont match!')
        return
      }

      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/update-password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: email.value,
            newPassword: newPassword.value
          })
        })

        if (!res.ok) throw new Error('Error when changing password')

        const data = await res.json()
        alert(data.message || 'Password successfully changed!')
        router.push('/login')
      } catch (err) {
        alert(err.message)
      }
}

    async function goToLogin() {
        router.push('/login')
    }
</script>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
}
#iq97 {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
#iyvg {
  background-color: #ffffff;
  width: 50vw;
  height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
}
#iece {
  height: 10vh;
}
#i4lyh {
  max-width: 400px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 25vw;
}
#iv0np,
#iytzy {
  margin-bottom: 15px;
}
#ic51e,
#i7v4n {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #888;
  border-radius: 6px;
}
#i5keq {
  display: flex;
  justify-content: space-between;
  align-items: center; /* вертикальное выравнивание */
}
#iyd0p {
  margin: 0;
  color: #0300ff;
  cursor: pointer;
}
#iopdy {
  padding: 10px 20px;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 4px;
  text-decoration: none;
}
#iopdy:hover {
    background: #04519d;
}
#iyd0p:hover {
    color: #04519d;
}
</style>