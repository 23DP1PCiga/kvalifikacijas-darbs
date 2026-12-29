<script>
import axios from 'axios'

export default {
  data() {
    return {
      user: null
    }
  },

  mounted() {
  this.loadUser()
  window.addEventListener('auth-changed', this.loadUser)
},

beforeUnmount() {
  window.removeEventListener('auth-changed', this.loadUser)
},

methods: {
  loadUser() {
    try {
      const savedUser = localStorage.getItem('user')
      this.user = savedUser ? JSON.parse(savedUser) : null
    } catch (error) {
      console.error('Neizdevās ielādēt lietotāju:', error)
      this.user = null
    }
  },

  async logout() {
    try {
      await axios.get('/sanctum/csrf-cookie')
      await axios.post('/logout')
    } catch (error) {
      console.error('Logout error:', error.response?.data || error)

      if (error.response?.status !== 401) {
        return
      }
    }

    this.user = null
    localStorage.removeItem('user')
    window.dispatchEvent(new Event('auth-changed'))
    this.$router.push('/')
  }
}
}
</script>

<template>
  <v-app>
    <!-- Kopējā galvene visām READALOT lapām. -->
    <v-app-bar flat :height="65" class="rd-bar">
  <div class="rd-header">

    <!-- Logo -->
    <router-link to="/" class="rd-logo">
      READALOT
    </router-link>

    <!-- pogas pa labi -->
    <div class="rd-actions">

      <router-link to="/books" class="rd-catalog">
        Katalogs
      </router-link>

      <!-- Ja lietotājs ir autorizēts -->
      <v-menu v-if="user" offset-y>
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" class="rd-login-btn" variant="flat">
            <span class="rd-user-name">{{ user.user_name }}</span>
            <v-icon end>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list class="rd-user-menu">
          <v-list-item v-if="user.role === 'admin'" @click="$router.push('/admin')">
            <v-list-item-title>Admin panel</v-list-item-title>
          </v-list-item>

          <v-list-item v-if="user.role === 'admin'" @click="$router.push('/admin/stats')">
            <v-list-item-title>Statistika</v-list-item-title>
          </v-list-item>

          <v-divider v-if="user.role === 'admin'" />

          <v-list-item @click="$router.push('/saved')">
            <v-list-item-title>Saglabātās grāmatas</v-list-item-title>
          </v-list-item>

          <v-list-item @click="$router.push('/boards')">
            <v-list-item-title>Kolekcijas</v-list-item-title>
          </v-list-item>

          <v-list-item @click="$router.push('/comments')">
            <v-list-item-title>Mani komentāri</v-list-item-title>
          </v-list-item>

          <v-divider />

          <v-list-item @click="logout">
            <v-list-item-title>Iziet</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>

      <!-- Ja lietotājs nav autorizēts -->
      <router-link v-else to="/login" class="rd-login-btn">
        Pieslēgties
      </router-link>

    </div>
  </div>
</v-app-bar>

    <!-- Šeit tiek attēlota izvēlētā lapa. -->
    <v-main class="rd-main">
      <RouterView />
    </v-main>

    <!-- Kopējā kājene visām lapām. -->
    <v-footer class="rd-footer">
      <div class="rd-footer-inner">
        <span>© 2026 READALOT</span>
      </div>
    </v-footer>
  </v-app>
</template>

<style>
/* READALOT Calm Library dizaina krāsas un fonti. */
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Rubik:wght@400;500;600;700&display=swap');

:root {
  --rd-pine: #302F2C;
  --rd-paper: #EFEDE3;
  --rd-mist: #D2CFC2;
  --rd-sage: #E3E0D4;
  --rd-clay: #B87D65;

  --rd-font-body: 'Figtree', sans-serif;
  --rd-font-display: 'Rubik', sans-serif;
}

html,
body,
#app,
.v-application {
  font-family: var(--rd-font-body);
  background: var(--rd-paper);
  color: var(--rd-pine);
}

.v-application,
.v-application button,
.v-application input,
.v-application textarea,
.v-application .v-btn,
.v-list-item,
.v-list-item-title {
  font-family: var(--rd-font-body);
}

a {
  color: inherit;
  text-decoration: none;
}

/* Galvene — maiga salvijas krāsa kā jaunajā sākumlapas dizainā. */
.rd-bar {
  background: var(--rd-sage) !important;
  color: var(--rd-pine) !important;
  height: 65px !important;
  min-height: 65px !important;
  border: 0 !important;
  box-shadow: none !important;
}

.rd-bar .v-toolbar__content {
  height: 65px !important;
  min-height: 65px !important;
  padding: 0 !important;
  display: block !important;
}

.rd-header {
  width: 100%;
  max-width: none;
  height: 100%;
  margin: 0;
  padding: 8px 5% 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
}

/* Vienkāršots logotips atbilstoši Stitch dizainam. */
.rd-logo {
  justify-self: start;
  color: var(--rd-pine);
  font-family: var(--rd-font-display);
  font-size: 24px;
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.8px;
  transition: opacity 120ms ease;
}

.rd-logo:hover {
  opacity: 0.72;
}

/* Navigācija. */
.rd-nav {
  display: flex;
  align-items: center;
  justify-self: center;
  gap: 32px;
}

.rd-nav-item {
  position: relative;
  padding: 8px 0;
  color: #57554F;
  font-size: 14px;
  line-height: 1.4;
  font-weight: 500;
  transition: color 120ms ease;
}

.rd-nav-item::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 2px;
  background: var(--rd-clay);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 160ms ease;
}

.rd-nav-item:hover,
.rd-nav-item.active {
  color: var(--rd-pine);
}

.rd-nav-item:hover::after,
.rd-nav-item.active::after {
  transform: scaleX(1);
}

/* Pieteikšanās pogas un lietotāja izvēlne. */
.rd-actions {
  display: flex !important;
  align-items: center;
  justify-content: flex-end;
  gap: 30px;
  margin-left: auto;
  flex-shrink: 0;
}

.rd-catalog {
  display: inline-flex;
  align-items: center;
  color: var(--rd-pine) !important;
  font-family: var(--rd-font-body);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.2s ease;
}

.rd-catalog:hover {
  opacity: 0.65;
}

.rd-login-btn {
  display: inline-flex !important;
  justify-content: center;
  align-items: center;
  min-width: 120px !important;
  height: 44px !important;
  padding: 0 20px !important;
  border: none !important;
  border-radius: 999px !important;
  background: #F7F5EE !important;
  color: var(--rd-pine) !important;
  font-family: var(--rd-font-body);
  font-size: 14px !important;
  font-weight: 600 !important;
  
  transition: background 0.2s ease, transform 0.2s ease;
}

.rd-user-name {
  font-family: 'Figtree', sans-serif !important;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}

.rd-login-btn:hover {
  background: #FFFFFF !important;
  transform: translateY(-1px);
}

.rd-login:hover {
  opacity: 0.7;
}

.rd-signup:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.rd-user {
  color: var(--rd-pine) !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

.rd-user-menu {
  background: var(--rd-paper) !important;
  color: var(--rd-pine) !important;
  border: 1px solid var(--rd-mist);
  border-radius: 12px !important;
  box-shadow: 0 12px 32px rgb(48 47 44 / 12%) !important;
}

.rd-user-menu .v-list-item {
  min-height: 42px;
  font-size: 14px;
}

.rd-user-menu .v-list-item:hover {
  background: var(--rd-sage);
}

/* Galvenais saturs. */
.rd-main {
  background: var(--rd-paper);
}

/* Kājenes noformējums tajā pašā krāsu paletē. */
.rd-footer {
  padding: 0 !important;
  background: var(--rd-paper) !important;
  color: var(--rd-pine) !important;
  border-top: 1px solid var(--rd-mist);
}

.rd-footer-inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 20px 22px;
  display: flex;           
  justify-content: center; 
  align-items: center;     
  text-align: center;      
  gap: 20px;
  font-size: 10px;
  font-weight: 500;
  color: #57554F;
}


/* Pielāgošana planšetēm un telefoniem. */
@media (max-width: 960px) {
  .rd-header {
    grid-template-columns: 1fr auto;
    padding: 0 20px;
  }

  .rd-nav {
    display: none;
  }

  .rd-footer-inner {
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }

  .rd-footer-links {
    justify-content: center;
    gap: 12px 20px;
  }
}

@media (max-width: 480px) {
  .rd-bar,
  .rd-bar .v-toolbar__content {
    height: 65px !important;
  }

  .rd-header {
    padding: 0 16px;
  }

  .rd-logo {
    font-size: 21px;
  }

  .rd-actions {
    gap: 10px;
  }

  .rd-login {
    font-size: 12px;
  }

  .rd-signup {
    height: 38px !important;
    padding: 0 14px !important;
    font-size: 12px !important;
  }

  .rd-footer-inner {
    padding: 18px 16px;
  }
}
</style>
