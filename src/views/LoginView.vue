<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import bcrypt from 'bcryptjs';

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

const login = async () => {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]')

    const user = users.find(
      u => { return u.email === email.value }
    )
    if (!user) {
      error.value = 'Utilisateur non trouvé'
    }
    if (user) {
      const isMatch = await bcrypt.compare(password.value, user.password);
      if (isMatch) {
        user.status = 'active'
        const index = users.findIndex(u => u.email === user.email)
        users[index] = user
        localStorage.setItem('users', JSON.stringify(users))

        localStorage.setItem('user', JSON.stringify(user))

        router.push('/home')
        return
      } else {
        error.value = 'Mot de passe incorrect'
      }
    } else {
      error.value = 'Email ou mot de passe incorrect'
    }

  } catch (error) {
    console.error(error);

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
    <p>Pas de compte ? <RouterLink to="/inscription">Inscrivez-vous</RouterLink>
    </p>
  </div>
  <SignUpView v-if="sign" />
</template>


<style scoped>
button {
  padding: 10px;
}

input {
  padding: 10px;
  max-width: 350px;
  /* padding-inline: 25px; */
}

form {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
}

.container {
  justify-content: center;
  align-items: center;
  margin-top: 300px;
  margin-left: 700px;
  padding: 15px;
  /* box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px; */
  box-shadow: rgba(0, 0, 0, 0.56) 0px 22px 70px 4px;
  /* margin: auto; */
  display: flex;
  flex-direction: column;
  width: 400px;
}
</style>
