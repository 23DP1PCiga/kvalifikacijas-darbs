<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const heroBook = '/image/hero-main.png'
const ctaBook = '/image/ctaBook.png'
const router = useRouter()

const books = ref([])
const search = ref('')
const activeMood = ref(0)

const moods = [
  { label: 'Mierīgs', text: 'Lēns, silts stāsts, kas palīdz nomierināties un noslēgt dienu.' },
  { label: 'Ziņkārīgs', text: 'Grāmata, kas atver jaunu skatupunktu un liek uzdot jautājumus.' },
  { label: 'Nostalģisks', text: 'Stāsts par atmiņām, bērnību un laikiem, kas aizgājuši.' },
  { label: 'Gribu piedzīvojumu', text: 'Spraigs sižets, kas neļauj nolikt grāmatu malā.' },
  { label: 'Melanholisks', text: 'Dziļa, domīga lasāmviela vēsiem vakariem.' },
  { label: 'Gribu pasmaidīt', text: 'Gaišs, sirsnīgs stāsts, kas uzlabo garastāvokli.' }
]

// Atver izvēlētās grāmatas lapu.
const goToBook = (id) => {
  router.push(`/books/${id}`)
}

// Meklēšanas tekstu nosūta uz katalogu.
const searchBooks = () => {
  const query = search.value.trim()

  if (query) {
    router.push({
      path: '/books',
      query: { q: query }
    })
  }
}

// Sākumlapā redzamās iespējas.
const features = [
  {
    n: 'I.',
    title: 'Meklē un filtrē',
    text: 'Plašs grāmatu katalogs ar meklēšanu pēc nosaukuma, autora un tēmas, kā arī filtriem pēc žanra, valodas, gada un vērtējuma.'
  },
  {
    n: 'II.',
    title: 'Personalizēti ieteikumi',
    text: 'READALOT ņem vērā tavas saglabātās un novērtētās grāmatas, lai piedāvātu lasāmvielu, kas atbilst tavām interesēm.'
  },
  {
    n: 'III.',
    title: 'Lasi digitālā vidē',
    text: 'Lasi grāmatas pārlūkā un turpini no vietas, kur iepriekš apstājies.'
  },
  {
    n: 'IV.',
    title: 'Saglabā un vērtē',
    text: 'Veido savu bibliotēku, vērtē grāmatas un raksti atsauksmes citiem lasītājiem.'
  },
  {
    n: 'V.',
    title: 'Tematiskās kolekcijas',
    text: 'Atklāj tematiskas izlases vai izveido savas kolekcijas — rudens vakariem, ceļojumiem vai klasikai.'
  },
  {
    n: 'VI.',
    title: 'Statistika un sasniegumi',
    text: 'Seko saviem lasīšanas paradumiem, izvirzi gada mērķi un krāj sasniegumus.'
  }
]

// Sešas visaugstāk novērtētās grāmatas.
const topBooks = computed(() => {
  return [...books.value]
    .sort((a, b) => Number(b.reviews_avg_rating || 0) - Number(a.reviews_avg_rating || 0))
    .slice(0, 6)
})

// Pašlaik izvēlētajam noskaņojumam parāda grāmatu no kataloga.
const pick = computed(() => {
  if (!books.value.length) {
    return null
  }

  return books.value[activeMood.value % books.value.length]
})

// Sākumlapā redzamās tematiskās izlases.
const collections = [
  {
    title: 'Latviešu klasika',
    count: '42 grāmatas',
    colors: ['#56514D', '#231F1D', '#DAD6D4']
  },
  {
    title: 'Rudens vakariem',
    count: '18 grāmatas',
    colors: ['#99CBB5', '#8E8986', '#332E2B']
  },
  {
    title: 'Īsi romāni līdz 200 lpp.',
    count: '27 grāmatas',
    colors: ['#332E2B', '#56514D', '#DAD6D4']
  },
  {
    title: 'Zinātne visiem',
    count: '15 grāmatas',
    colors: ['#231F1D', '#99CBB5', '#8E8986']
  }
]

// Ja vāks saglabāts Laravel storage mapē, izveidot tā publisko adresi.
const coverSrc = (book) => {
  if (!book.cover) {
    return null
  }

  return book.cover.startsWith('books/')
    ? `/storage/${book.cover}`
    : book.cover
}

// Ielādē grāmatu sarakstu, kad sākumlapa tiek atvērta.
onMounted(async () => {
  try {
    const response = await axios.get('/api/books')
    books.value = response.data
  } catch (error) {
    console.error('Neizdevās ielādēt grāmatas:', error)
  }
})
</script>


<template>
  <div class="home">
    <!-- Galvene -->
    <main>
      <!-- Galvenā sadaļa -->
      <section class="hero">
        <div class="container hero-content">
         
          <h1>Atrodi, lasi un izbaudi grāmatas vienuviet</h1>
          <p class="hero-description">
            READALOT apvieno grāmatu katalogu, lasīšanu digitālā vidē un
            personalizētus ieteikumus. Saglabā, vērtē un seko savai lasīšanas
            pieredzei — mēs palīdzēsim atrast nākamo grāmatu, kas tieši tev patiks.
          </p>

          <div class="search-area">
            <label for="hero-search" class="search-label">
              Meklē grāmatu pēc nosaukuma, autora vai tēmas
            </label>
            <div class="search-control">
              <v-icon class="search-icon" size="21">mdi-magnify</v-icon>
              <input
                id="hero-search"
                v-model="search"
                type="search"
                placeholder="Nosaukums, autors vai tēma..."
                @keyup.enter="searchBooks"
              />
              <button class="button button-dark search-button "  @click="searchBooks">
                Meklēt
              </button>
            </div>
          </div>

          <div class="hero-actions">
            <v-btn to="/register" class="button button-dark" variant="flat">
              Izveidot kontu
            </v-btn>
            <router-link to="/books" class="button button-light">
              Apskatīt katalogu
            </router-link>
          </div>

          <div class="hero-illustration">
            <img
              :src="heroBook"
              alt="Atvērta grāmata kā mājīga gulta ar spilvenu un grāmatzīmi"
            />
        </div>
        </div>
      </section>

      <!-- Izvēle pēc noskaņojuma -->
      <section id="moods" class="mood-section">
        <div class="container mood-layout">
          <div class="mood-intro">
            <span class="eyebrow eyebrow-muted">Izvēle pēc noskaņojuma</span>
            <h2>Kāda grāmata tev vajadzīga šovakar?</h2>
            <p>
              Pastāsti, kā jūties — READALOT piemeklēs grāmatu, kas atbilst
              noskaņojumam.
            </p>
          </div>

          <div class="mood-content">
            <div class="mood-chips" role="group" aria-label="Noskaņojuma filtri">
              <button
                v-for="(mood, index) in moods"
                :key="mood.label"
                class="mood-chip"
                :class="{ active: activeMood === index }"
                :aria-pressed="activeMood === index"
                @click="activeMood = index"
              >
                {{ mood.label }}
              </button>
            </div>

            <article v-if="pick" class="recommendation-card" @click="goToBook(pick.id)">
              <img
                v-if="coverSrc(pick)"
                :src="coverSrc(pick)"
                :alt="pick.title"
                class="recommendation-cover"
              />
              <div v-else class="recommendation-cover cover-placeholder">
                <span>{{ pick.title }}</span>
              </div>
              <div class="recommendation-info">
                <span class="eyebrow recommendation-eyebrow">Mūsu ieteikums</span>
                <h3>{{ pick.title }}</h3>
                <p class="recommendation-author">{{ pick.author }}</p>
                <p class="recommendation-description">{{ moods[activeMood].text }}</p>
                <span class="text-link">Uzzināt vairāk <span aria-hidden="true">→</span></span>
              </div>
            </article>
            <div v-else class="recommendation-card empty-recommendation">
              <p>Grāmatas pašlaik nav pieejamas. Apskati katalogu vēlāk!</p>
              <router-link to="/books" class="text-link">Atvērt katalogu →</router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- Iespējas -->
      <section id="features" class="section features-section">
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">Ko piedāvā READALOT</span>
            <h2>Viss, kas saistīts ar lasīšanu — vienā vietā</h2>
          </div>

          <div class="features-grid">
            <article class="feature-card feature-search">
              <div class="feature-visual search-visual">
                <div class="mini-search"><v-icon size="18">mdi-magnify</v-icon> Nosaukums, autors vai tēma...</div>
                <div class="mini-filters">
                  <span class="selected">Žanrs</span><span>Valoda</span><span>Gads</span><span>Vērtējums</span>
                </div>
              </div>
              <div>
                <h3>{{ features[0].title }}</h3>
                <p>{{ features[0].text }}</p>
              </div>
            </article>

            <article class="feature-card feature-personal">
              <div class="personal-covers">
                <span class="mini-book mini-book-one">Dvēseļu<br />putenis</span>
                <span class="mini-book mini-book-two">Simts<br />vientulības<br />gadi</span>
                <span class="mini-book mini-book-three">Baltā<br />grāmata</span>
              </div>
              <div>
                <h3>{{ features[1].title }}</h3>
                <p>{{ features[1].text }}</p>
              </div>
            </article>

            <article class="feature-card feature-reading">
              <div class="reading-lines">
                <span></span><span></span><span></span><span></span>
              </div>
              <div>
                <h3>{{ features[2].title }}</h3>
                <p>{{ features[2].text }}</p>
              </div>
            </article>

            <article class="feature-card feature-rating">
              <div class="rating-stars" aria-label="Četras no piecām zvaigznēm">
                <v-icon v-for="n in 4" :key="n" size="36">mdi-star</v-icon>
                <v-icon size="36">mdi-star-outline</v-icon>
              </div>
              <div>
                <h3>{{ features[3].title }}</h3>
                <p>{{ features[3].text }}</p>
              </div>
            </article>

            <article class="feature-card feature-collections">
              <div class="collection-tags">
                <span class="mini-collection mini-collection-one">Miļākie</span>
                <span class="mini-collection mini-collection-two">Izlāsit vēlak</span>
                <span class="mini-collection mini-collection-three">Ceļā</span>
              </div>
              <div>
                <h3>{{ features[4].title }}</h3>
                <p>{{ features[4].text }}</p>
              </div>
            </article>

            <article class="feature-card feature-statistics">
              <div class="statistics-copy">
                <h3>{{ features[5].title }}</h3>
                <p>{{ features[5].text }}</p>
              </div>
              <div class="statistics-chart" aria-hidden="true">
                <span v-for="(height, index) in [42, 58, 35, 75, 58, 100, 28]" :key="index" :style="{ height: height + '%' }"></span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Populārākās grāmatas -->
      <section id="popular" class="section popular-section">
        <div class="container">
          <div class="section-topline">
            <div class="section-heading">
              <span class="eyebrow">No kataloga</span>
              <h2>Šobrīd populāras</h2>
            </div>
            <router-link to="/books" class="button button-dark catalog-button">
              Viss katalogs
            </router-link>
          </div>

          <div v-if="topBooks.length" class="books-grid">
            <article
              v-for="book in topBooks"
              :key="book.id"
              class="book-card"
              @click="goToBook(book.id)"
            >
              <div class="book-image-wrap">
                <img v-if="coverSrc(book)" :src="coverSrc(book)" :alt="book.title" />
                <div v-else class="book-placeholder">{{ book.title }}</div>
              </div>
              <h3>{{ book.title }}</h3>
              <p class="book-meta">
                <v-icon size="16" class="star-icon">mdi-star</v-icon>
                <span class="book-rating">{{ Number(book.reviews_avg_rating || 0).toFixed(1) }}</span>
                <span>· {{ book.author }}</span>
              </p>
            </article>
          </div>
          <p v-else class="empty-books">Grāmatas pašlaik nav pieejamas.</p>
        </div>
      </section>

      <!-- Lasīšanas progress -->
      <section id="reading-progress" class="section progress-section">
        <div class="container">
          <div class="section-heading progress-heading">
            <span class="eyebrow">Kā tas darbojas</span>
            <h2>Lasīšanas progress</h2>
            <p>
              Turpini lasīt no vietas, kur apstājies, seko līdzi katras grāmatas
              lasīšanas progresam un pārvaldi savu lasīšanas vēsturi.
            </p>
          </div>

          <div class="progress-layout">
            <div class="progress-preview">
              <div class="progress-preview-header">
                <span>Lasīšanas saraksts</span>
                <span>3 grāmatas</span>
              </div>

              <div class="progress-book">
                <div class="progress-cover cover-snow">Dvēseļu<br />putenis</div>
                <div class="progress-book-info">
                  <div class="progress-title-row"><h3>Dvēseļu putenis</h3><span>67%</span></div>
                  <p>14. nodaļa · 214. no 320 lpp.</p>
                  <div class="progress-track"><span style="width: 67%"></span></div>
                </div>
              </div>

              <div class="progress-book">
                <div class="progress-cover cover-solitude">Simts<br />vientulības<br />gadi</div>
                <div class="progress-book-info">
                  <div class="progress-title-row"><h3>Simts vientulības gadi</h3><span>44%</span></div>
                  <p>7. nodaļa · 182. no 416 lpp.</p>
                  <div class="progress-track"><span style="width: 44%"></span></div>
                </div>
              </div>

              <div class="progress-book">
                <div class="progress-cover cover-surveyors">Mērnieku<br />laiki</div>
                <div class="progress-book-info">
                  <div class="progress-title-row"><h3>Mērnieku laiki</h3><span>100%</span></div>
                  <p>Pabeigta · 368 lpp.</p>
                  <div class="progress-track"><span class="complete" style="width: 100%"></span></div>
                </div>
              </div>
            </div>

            <div class="progress-benefits">
              <article>
                <v-icon>mdi-bookmark-outline</v-icon>
                <div><h3>Turpini no pēdējās lappuses</h3><p>Tava vieta grāmatā saglabājas automātiski, lai vari atsākt lasīšanu tieši tur, kur apstājies.</p></div>
              </article>
              <article>
                <v-icon>mdi-chart-donut</v-icon>
                <div><h3>Pārskatāms katras grāmatas progress</h3><p>Seko līdzi izlasīto lappušu skaitam, nodaļai un procentuālajam progresam vienā mirklī.</p></div>
              </article>
              <article>
                <v-icon>mdi-history</v-icon>
                <div><h3>Sakārtota lasīšanas vēsture</h3><p>Pārvaldi pašlaik lasītās un jau pabeigtās grāmatas vienā sakārtotā sarakstā.</p></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- Aicinājums izveidot kontu -->
      <section id="cta" class="cta-section">
        <div class="container cta-content">
          <h2>Tava nākamā grāmata jau gaida</h2>
          <p>
            Izveido kontu, saglabā pirmās grāmatas un saņem ieteikumus, kas
            pielāgoti tavām interesēm un lasīšanas paradumiem.
          </p>
          <div class="cta-actions">
            <v-btn to="/register" class="button button-dark" variant="flat">
              Izveidot kontu
            </v-btn>
            <v-btn to="/login" class="button button-light" variant="flat">
              Man jau ir konts
            </v-btn>
          </div>
          <div class="cta-illustration">
             <img
              :src="heroBook"
              alt="Aizvērta grāmata"
            />
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Rubik:wght@400;500;600;700&display=swap");
.home {
  color: var(--pine);
  background: var(--surface);
  font-family: "Figtree", sans-serif;
  overflow: hidden;
}
.container {
  width: min(100% - 48px, 1200px);
  margin: 0 auto;
}
.site-header {
  background: var(--sage);
}
.header-inner {
  min-height: 76px;
  display: flex;
  align-items: center;
}
.brand {
  color: var(--pine);
  text-decoration: none;
  font: 700 25px "Rubik", sans-serif;
  letter-spacing: -1px;
}
.hero {
  background: var(--sage);
  text-align: center;
  padding: 5px 0 0;
}
.hero-content {
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero h1 {
  max-width: 850px;
  margin: 8px 0 0px;
  font: 700 clamp(36px, 5vw, 58px)/1.1 "Rubik", sans-serif;
  letter-spacing: -1.6px;
}
.hero-description {
  max-width: 760px;
  margin: 0;
  font-size: 16px;
  line-height: 1.65;
}
.search-area {
  width: min(100%, 620px);
  margin-top: 30px;
}
.search-label {
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 700;
}
.search-control {
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 7px 6px 20px;
  background: var(--surface);
  border-radius: 999px;
  box-shadow: 0 5px 16px #302f2c18;
}
.search-icon {
  color: #77746c;
}
.search-control input {
  min-width: 0;
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--pine);
  font: 15px "Figtree", sans-serif;
}
.search-control input::placeholder {
  color: #77746c;
}
.button {
  min-height: 46px !important;
  padding: 0 25px !important;
  border-radius: 999px !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: 700 13px "Figtree", sans-serif !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
  text-decoration: none;
  box-shadow: none !important;
}
.button-dark {
  background: var(--pine) !important;
  color: var(--paper) !important;
}

.button-light {
  background: var(--surface) !important;
  color: var(--pine) !important;
}
.button:hover {
  opacity: .88;
}
.search-button {
  min-height: 44px !important;
  padding: 0 24px !important;
}
.hero-actions, .cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 20px;
}
.hero-illustration {
  width: 100%;
  max-width: 850px;
  margin-top: 35px;
}
.hero-illustration img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}
.mood-section {
  background: var(--pine);
  color: var(--paper);
  padding: 76px 0;
}

.mood-section h2{
  color: var(--paper);
}
.mood-layout {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 56px;
  align-items: start;
}
.mood-intro {
  padding-top: 18px;
}
.eyebrow-muted {
  color: var(--mist);
}
.mood-intro h2, .section-heading h2, .cta-content h2 {
  margin: 14px 0;
  font: 700 clamp(30px, 3.8vw, 46px)/1.15 "Rubik", sans-serif;
  letter-spacing: -.8px;
}
.mood-intro p {
  max-width: 420px;
  margin: 0;
  color: var(--mist);
  font-size: 15px;
  line-height: 1.7;
}
.mood-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.mood-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}
.mood-chip {
  padding: 10px 17px;
  border: 0;
  border-radius: 999px;
  background: var(--mist);
  color: var(--pine);
  font: 700 12px "Figtree", sans-serif;
  cursor: pointer;
  transition: background .15s, color .15s;
}
.mood-chip:hover {
  opacity: .88;
}
.mood-chip.active {
  background: var(--clay);
  color: var(--paper);
}
.recommendation-card {
  display: flex;
  align-items: center;
  gap: 26px;
  padding: 25px;
  border-radius: 14px;
  background: var(--surface);
  color: var(--pine);
  cursor: pointer;
  box-shadow: 0 14px 30px #0002;
  transition: transform .2s;
}
.recommendation-card:hover {
  transform: translateY(-4px);
}
.recommendation-cover {
  width: 128px;
  aspect-ratio: 2 / 3;
  flex: 0 0 auto;
  border-radius: 4px;
  object-fit: cover;
  box-shadow: 0 5px 14px #0002;
}
.cover-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: var(--mist);
  color: var(--pine);
  font: 700 18px "Rubik", sans-serif;
  text-align: center;
}
.recommendation-info h3 {
  margin: 8px 0 4px;
  font: 700 24px "Rubik", sans-serif;
}
.recommendation-eyebrow {
  color: var(--muted);
  font-size: 11px;
}
.recommendation-author {
  margin: 0 0 10px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 700;
}
.recommendation-description {
  margin: 0 0 15px;
  color: #66635c;
  font-size: 14px;
  line-height: 1.6;
}
.text-link {
  display: inline-flex;
  gap: 7px;
  color: var(--pine);
  font-size: 12px;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--clay);
  text-underline-offset: 4px;
}
.empty-recommendation {
  flex-direction: column;
  align-items: flex-start;
}
.section {
  padding: 82px 0;
}
.features-section, .popular-section, .progress-section {
  background: var(--surface);
}
.section-heading {
  max-width: 700px;
  margin-bottom: 32px;
}
.section-heading h2 {
  color: var(--pine);
  margin: 12px 0 0;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 18px;
}
.feature-card {
  min-height: 260px;
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  padding: 26px;
  border-radius: 14px;
  background: var(--sage);
  color: var(--pine);
}
.feature-card h3 {
  margin: 8px 0;
  font: 700 22px/1.25 "Rubik", sans-serif;
}
.feature-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
}
.feature-search, .feature-personal {
  grid-column: span 6;
  min-height: 320px;
}
.feature-search {
  background: #e3e0d4;
  flex-direction: column; 
  justify-content: center; 
  text-align: left;
}
.feature-personal, .feature-statistics {
  background: var(--pine);
  color: var(--paper);
}

.feature-personal, .feature-statistics  {
  color: var(--sage);
}
.feature-visual {
  min-height: 105px;
  padding: 17px;
  border: 1px solid #d2cfc2;
  border-radius: 10px;
  background: #d2cfc255;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}
.mini-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 30px;
  background: var(--surface);
  color: #77746c;
  font-size: 12px;
}
.mini-filters, .collection-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.mini-filters span, .collection-tags span {
  padding: 7px 11px;
  border-radius: 20px;
  background: var(--surface);
  color: var(--pine);
  font-size: 10px;
  font-weight: 700;
}
.mini-filters span.selected, .collection-tags span:nth-child(2) {
  background: var(--pine);
  color: var(--paper);
}
.personal-covers {
  display: flex;
  align-items: center;
  gap: 13px;
  min-height: 112px;
}
.mini-book {
  width: 120px;
  height: 154px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 7px;
  color: var(--paper);
  text-align: center;
  font: 600 12px "Rubik", sans-serif;
  box-shadow: 0 6px 15px #0003;
}
.mini-book-one {
  background: #56514d;
  transform: rotate(-4deg);
}
.mini-book-two {
  background: #b87d65;
  color: var(--pine);
  transform: rotate(3deg);
}
.mini-book-three {
  background: #77746c;
}
.feature-reading {
  background: var(--sage);
}
.reading-lines {
  width: 80%;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--surface);
  border-radius: 10px;
}
.reading-lines span {
  height: 7px;
  border-radius: 10px;
  background: var(--pine);
}
.reading-lines span:nth-child(2) {
  width: 84%;
}
.reading-lines span:nth-child(4) {
  width: 66%;
}
.feature-rating {
  background: #e3e0d4;
  justify-content: center; 
  align-items: flex-start; 
  text-align: left;   
}
.rating-stars {
  display: flex;
  gap: 4px;
  color: var(--clay);
}
.feature-collections {
  background: #d2cfc2;
  justify-content: center; 
  align-items: flex-start; 
  text-align: left;
}

.mini-collection {
  width: 105px;
  height: 105px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 7px;
  color: var(--paper);
  text-align: center;
  font: 600 15px "Rubik", sans-serif;
  box-shadow: 0 6px 15px #0003;
}
.mini-collection-one {
  background: #56514d;
}
.mini-collection-two {
  background: #b87d65;
 
}
.mini-collection-three {
  background: #77746c;
}
.feature-statistics {
  grid-column: span 12;
  min-height: 210px;
  flex-direction: row;
  align-items: center;
}
.statistics-copy {
  max-width: 470px;
}
.statistics-chart {
  height: 125px;
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 10px;
}
.statistics-chart span {
  flex: 1;
  border-radius: 6px 6px 0 0;
  background: var(--mist);
}
.statistics-chart span:nth-child(6) {
  background: var(--clay);
}
.statistics-chart span:nth-child(7) {
  background: var(--paper);
}
.section-topline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
}
.section-topline .section-heading {
  margin: 0;
}
.catalog-button {
  min-height: 40px !important;
  padding: 0 20px !important;
}
.books-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 22px;
}
.book-card {
  min-width: 0;
  cursor: pointer;
}
.book-image-wrap {
  overflow: hidden;
  border-radius: 7px;
  box-shadow: 0 6px 18px #302f2c22;
  transition: transform .2s;
}
.book-card:hover .book-image-wrap {
  transform: translateY(-5px);
}
.book-image-wrap img, .book-placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.book-placeholder {
  padding: 12px;
  background: var(--mist);
  color: var(--pine);
  font: 700 18px "Rubik", sans-serif;
}
.book-card h3 {
  margin: 12px 0 5px;
  font: 700 16px/1.3 "Rubik", sans-serif;
}
.book-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}
.star-icon {
  color: var(--clay);
}
.book-rating {
  color: var(--pine);
  font: 500 12px "Spline Sans Mono", monospace;
}
.empty-books {
  color: var(--muted);
}
.progress-section {
  padding-top: 25px;
}
.progress-heading p {
  max-width: 650px;
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}
.progress-layout {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 24px;
}
.progress-preview {
  padding: 27px;
  border-radius: 14px;
  background: var(--pine);
  color: var(--paper);
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.progress-preview-header {
  display: flex;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid #d2cfc244;
  color: var(--mist);
  font-size: 12px;
  font-weight: 700;
}
.progress-book {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 13px;
  border-radius: 9px;
  background: #efede31a;
}
.progress-cover {
  width: 48px;
  aspect-ratio: 2 / 3;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  text-align: center;
  font: 600 8px "Rubik", sans-serif;
  color: var(--paper);
}
.cover-snow {
  background: #56514d;
}
.cover-solitude {
  background: #b87d65;
  color: var(--pine);
}
.cover-surveyors {
  background: #77746c;
}
.progress-book-info {
  flex: 1;
  min-width: 0;
}
.progress-title-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.progress-title-row h3 {
  margin: 0;
  font: 600 14px "Rubik", sans-serif;
}
.progress-title-row span {
  flex: 0 0 auto;
  font: 500 11px "Spline Sans Mono", monospace;
}
.progress-book-info p {
  margin: 6px 0 9px;
  color: var(--mist);
  font-size: 11px;
}
.progress-track {
  height: 7px;
  overflow: hidden;
  border-radius: 10px;
  background: #d2cfc244;
}
.progress-track span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--clay);
}
.progress-track span.complete {
  background: var(--paper);
}
.progress-benefits {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.progress-benefits article {
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 22px;
  border-radius: 12px;
  background: var(--sage);
  overflow: hidden;
  transition: transform .2s;
}
.progress-benefits article :deep(.v-icon) {
  color: var(--clay);
  font-size: 25px;
}
.progress-benefits article:hover {
  transform: translateY(-4px);
}
.progress-benefits h3 {
  margin: 0 0 6px;
  font: 700 17px "Rubik", sans-serif;
}
.progress-benefits p {
  margin: 0;
  color: #66635c;
  font-size: 13px;
  line-height: 1.6;
}
.cta-section {
  padding: 78px 0 0;
  background: var(--sage);
  text-align: center;
}
.cta-content {
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.cta-content h2 {
  margin: 0 0 12px;
}
.cta-content > p {
  max-width: 650px;
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
}
.cta-actions {
  margin-top: 22px;
}
.cta-illustration {
  width: min(100%, 340px);
  margin-top: 35px;
}
.cta-illustration img {
  display: block;
  width: 100%;
  height: auto;
}
@media (max-width: 1000px) {
  .books-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .mood-layout, .progress-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .mood-intro {
    padding-top: 0;
  }
}
@media (max-width: 700px) {
  .container {
    width: min(100% - 32px, 1200px);
  }
  .hero {
    padding-top: 30px;
  }
  .hero h1 {
    font-size: 36px;
    letter-spacing: -.8px;
  }
  .hero-description {
    font-size: 15px;
  }
  .search-control {
    min-height: 54px;
    padding-left: 14px;
  }
  .search-control input {
    font-size: 13px;
  }
  .search-button {
    padding: 0 16px !important;
  }
  .hero-illustration {
    margin-top: 26px;
  }
  .mood-section, .section {
    padding: 58px 0;
  }
  .mood-intro h2, .section-heading h2, .cta-content h2 {
    font-size: 31px;
  }
  .recommendation-card {
    gap: 16px;
    padding: 17px;
  }
  .recommendation-cover {
    width: 94px;
  }
  .recommendation-info h3 {
    font-size: 19px;
  }
  .recommendation-description {
    font-size: 12px;
  }
  .features-grid {
    grid-template-columns: 1fr;
  }
  .feature-card, .feature-search, .feature-personal, .feature-statistics {
    grid-column: span 1;
    min-height: 235px;
  }
  .feature-statistics {
    flex-direction: column;
    align-items: stretch;
  }
  .statistics-chart {
    min-height: 100px;
  }
  .section-topline {
    align-items: flex-start;
    flex-direction: column;
  }
  .books-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 14px;
  }
  .book-card h3 {
    font-size: 14px;
  }
  .progress-preview {
    padding: 17px;
  }
  .progress-book {
    padding: 10px;
    gap: 10px;
  }
  .progress-title-row h3 {
    font-size: 12px;
  }
  .progress-book-info p {
    font-size: 10px;
  }
  .progress-benefits article {
    padding: 17px;
  }
  .cta-section {
    padding-top: 58px;
  }
}
@media (max-width: 390px) {
  .hero h1 {
    font-size: 31px;
  }
  .hero-actions {
    width: 100%;
    flex-direction: column;
  }
  .hero-actions :deep(.v-btn), .hero-actions .button {
    width: 100%;
  }
  .mood-chip {
    padding: 9px 12px;
    font-size: 11px;
  }
  .recommendation-card {
    align-items: flex-start;
  }
  .recommendation-cover {
    width: 78px;
  }
}

</style>
