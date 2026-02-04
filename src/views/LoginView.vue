<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

const login = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')

  const user = users.find(
    u => u.email === email.value && u.password === password.value
  )

  if (user) {
    localStorage.setItem('user', JSON.stringify(user))
    router.push('/home')
  } else {
    error.value = 'Email ou mot de passe incorrect'
  }
}
</script>


<template>
  <div class="container">
    <h2>Connexion</h2>
    <form @submit.prevent="login">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Mot de passe" required />
      <button type="submit">Se connecter</button>
    </form>
    <p v-if="error" style="color: red;">{{ error }}</p>
    <p>Pas de compte ? <RouterLink to="/inscription">Inscrivez-vous</RouterLink></p>
  </div>
  <SignUpView v-if="sign"/>
</template>


<style scoped>
button{
    padding: 10px;
}
input{
    padding: 10px;
    /* padding-inline: 25px; */
}
form{
    display: flex;
    flex-direction: column;
    row-gap: 10px;
}
.container{
    justify-content: center;
    align-items: center;
    margin-top: 300px;
    margin-left: 700px;
    padding: 15px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
/* margin: auto; */
    display: flex;
    flex-direction: column;
    width: 400px;
}

</style>

