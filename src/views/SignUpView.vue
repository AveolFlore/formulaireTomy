<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const password1 = ref('')
const router = useRouter()

const registerUsers = () => {
  if (password.value !== password1.value) {
    alert('Les mots de passe ne correspondent pas')
    return
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]')

  const exists = users.find(u => u.email === email.value)
  if (exists) {
    alert('Cet email est déjà utilisé')
    return
  }

  const newUser = {
    name: name.value,
    email: email.value,
    password: password.value
  }

  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))

  router.push('/') 
}
</script>


<template>
    <div class="centrer">
        <div class="container">
        <h2>Inscription</h2>
        <form @submit.prevent="registerUsers">
            <input v-model="name" type="text" placeholder="votre nom" required />
            <input v-model="email" type="email" placeholder="Email" required />
            <input v-model="password" type="password" placeholder="Mot de passe" required />
            <input v-model="password1" type="password" placeholder="confirmez le Mot de passe" required />
            <button type="submit">S'inscrire</button>
        </form>
        <p>Déjà un compte ? <RouterLink to="/">Connectez-vous</RouterLink>
        </p>

    </div>
    </div>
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
/* .center{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
} */
</style>