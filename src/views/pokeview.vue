<script setup>
import { computed, ref } from 'vue'

const query = ref('pikachu')
const pokemon = ref(null)
const loading = ref(false)
const error = ref('')

const sprite = computed(() => {
    return (
        pokemon.value?.sprites?.other?.['official-artwork']?.front_default ||
        pokemon.value?.sprites?.front_default ||
        ''
    )
})

async function searchPokemon() {
    const name = query.value.trim().toLowerCase()

    if (!name) {
        error.value = 'Escribe un nombre.'
        pokemon.value = null
        return
    }

    loading.value = true
    error.value = ''

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)

        if (!response.ok) {
            throw new Error('No se encontró el Pokémon.')
        }

        pokemon.value = await response.json()
    } catch (err) {
        pokemon.value = null
        error.value = err instanceof Error ? err.message : 'Error al buscar el Pokémon.'
    } finally {
        loading.value = false
    }
}

searchPokemon()
</script>

<template>
    <main class="pokedex-shell">
        <section class="pokedex">
            <div class="pokedex__left">
                <div class="sensor sensor--big"></div>
                <div class="sensor sensor--small sensor--green"></div>
                <div class="sensor sensor--small sensor--yellow"></div>
                <div class="sensor sensor--small sensor--red"></div>

                <div class="screen-frame">
                    <div class="screen-top-dots">
                        <span></span>
                        <span></span>
                    </div>

                    <div class="screen">
                        <div v-if="loading" class="screen__state">Buscando...</div>

                        <template v-else-if="pokemon">
                            <img class="pokemon-image" :src="sprite" :alt="pokemon.name" />

                            <div class="pokemon-info">
                                <h1>#{{ pokemon.id }} {{ pokemon.name }}</h1>
                                <p>Altura: {{ pokemon.height }}</p>
                                <p>Peso: {{ pokemon.weight }}</p>
                                <p>Tipos: {{ pokemon.types.map((type) => type.type.name).join(', ') }}</p>
                                <p>Habilidades: {{ pokemon.abilities.map((ability) => ability.ability.name).join(', ') }}</p>
                            </div>
                        </template>

                        <div v-else class="screen__state">
                            Busca un Pokémon para mostrar su imagen y datos.
                        </div>
                    </div>
                </div>

                <div class="search-bar">
                    <input
                        v-model="query"
                        type="text"
                        placeholder="Escribe un Pokémon"
                        @keyup.enter="searchPokemon"
                    />
                    <button type="button" @click="searchPokemon">Buscar</button>
                </div>

                <p v-if="error" class="error-message">{{ error }}</p>
            </div>

            <div class="pokedex__right">
                <div class="accent-line"></div>
                <div class="accent-line accent-line--short"></div>
                <div class="pad pad--circle"></div>
                <div class="pad pad--cross"></div>
                <div class="status-panel"></div>
            </div>
        </section>
    </main>
</template>

<style scoped>
:global(*) {
    box-sizing: border-box;
}

:global(body) {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    background:
        radial-gradient(circle at top, rgba(255, 255, 255, 0.2), transparent 30%),
        linear-gradient(180deg, #7a0000 0%, #4a0000 100%);
}

.pokedex-shell {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 1.5rem;
}

.pokedex {
    width: min(980px, 100%);
    min-height: 640px;
    display: grid;
    grid-template-columns: 1.5fr 0.7fr;
    gap: 1rem;
    padding: 1rem;
    border-radius: 2.25rem;
    background: linear-gradient(145deg, #ff3b57 0%, #d8002f 38%, #b10023 100%);
    border: 5px solid #740010;
    box-shadow:
        0 30px 80px rgba(0, 0, 0, 0.45),
        inset 0 2px 0 rgba(255, 255, 255, 0.25),
        inset 0 -6px 18px rgba(0, 0, 0, 0.18);
    position: relative;
    overflow: hidden;
}

.pokedex::before {
    content: '';
    position: absolute;
    inset: 1rem;
    border-radius: 1.7rem;
    border: 3px solid rgba(255, 255, 255, 0.18);
    pointer-events: none;
}

.pokedex__left,
.pokedex__right {
    position: relative;
    z-index: 1;
}

.pokedex__left {
    padding: 3rem 1.5rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.sensor {
    position: absolute;
    border-radius: 50%;
}

.sensor--big {
    top: 0.9rem;
    left: 1rem;
    width: 3.4rem;
    height: 3.4rem;
    background: radial-gradient(circle at 35% 35%, #8feeff 0 18%, #0c7f98 30%, #054d61 70%, #00394a 100%);
    border: 5px solid #d9faff;
    box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.15);
}

.sensor--small {
    top: 1rem;
    width: 0.9rem;
    height: 0.9rem;
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
}

.sensor--green {
    left: 5.1rem;
    background: #47d16c;
}

.sensor--yellow {
    left: 6.45rem;
    background: #ffd54f;
}

.sensor--red {
    left: 7.8rem;
    background: #ff6b6b;
}

.screen-frame {
    margin-top: 2.1rem;
    padding: 1rem;
    border-radius: 1.7rem;
    background: linear-gradient(180deg, #f3f3f3 0%, #cfd3d8 100%);
    border: 4px solid #272727;
    box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.8),
        0 16px 30px rgba(0, 0, 0, 0.18);
}

.screen-top-dots {
    display: flex;
    justify-content: center;
    gap: 0.55rem;
    margin-bottom: 0.75rem;
}

.screen-top-dots span {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: #d44d5d;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);
}

.screen {
    min-height: 340px;
    border-radius: 1rem;
    background: linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%);
    border: 3px solid #232323;
    padding: 1.25rem;
    display: grid;
    place-items: center;
    text-align: center;
    gap: 1rem;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.screen__state {
    color: #4a4a4a;
    font-size: 1.1rem;
    font-weight: 700;
}

.pokemon-image {
    width: min(220px, 70%);
    aspect-ratio: 1;
    object-fit: contain;
    image-rendering: auto;
    filter: drop-shadow(0 16px 18px rgba(0, 0, 0, 0.2));
}

.pokemon-info {
    width: 100%;
    display: grid;
    gap: 0.35rem;
    color: #1f1f1f;
}

.pokemon-info h1 {
    margin: 0 0 0.35rem;
    font-size: clamp(1.5rem, 3vw, 2.3rem);
    text-transform: capitalize;
}

.pokemon-info p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.3;
}

.search-bar {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.75rem;
}

.search-bar input {
    height: 3.2rem;
    border: 3px solid #232323;
    border-radius: 0.9rem;
    padding: 0 1rem;
    font-size: 1rem;
    outline: none;
    background: #fff;
}

.search-bar input:focus {
    box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.2);
}

.search-bar button {
    min-width: 7.5rem;
    border: 3px solid #232323;
    border-radius: 0.9rem;
    background: #38c172;
    color: #fff;
    font-weight: 900;
    letter-spacing: 0.04em;
    cursor: pointer;
}

.search-bar button:hover {
    filter: brightness(1.05);
}

.error-message {
    margin: 0;
    color: #fff3f3;
    font-weight: 700;
    text-align: center;
}

.pokedex__right {
    padding: 3.5rem 1rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
}

.accent-line {
    height: 0.9rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.4);
    border: 2px solid rgba(0, 0, 0, 0.22);
}

.accent-line--short {
    width: 75%;
}

.pad {
    border: 4px solid #222;
    background: linear-gradient(180deg, #303030 0%, #101010 100%);
    box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.08);
}

.pad--circle {
    width: 7.5rem;
    height: 7.5rem;
    border-radius: 50%;
    align-self: center;
}

.pad--cross {
    width: 7.5rem;
    height: 7.5rem;
    align-self: center;
    clip-path: polygon(40% 0, 60% 0, 60% 40%, 100% 40%, 100% 60%, 60% 60%, 60% 100%, 40% 100%, 40% 60%, 0 60%, 0 40%, 40% 40%);
}

.status-panel {
    margin-top: auto;
    height: 5rem;
    border-radius: 1rem;
    background: linear-gradient(180deg, #3fd18a 0%, #1f9b5c 100%);
    border: 4px solid #223;
}

@media (max-width: 900px) {
    .pokedex {
        grid-template-columns: 1fr;
    }

    .pokedex__right {
        display: none;
    }
}

@media (max-width: 640px) {
    .pokedex-shell {
        padding: 0.75rem;
    }

    .pokedex {
        min-height: auto;
        padding: 0.8rem;
        border-radius: 1.5rem;
    }

    .pokedex__left {
        padding: 2.7rem 0.5rem 0.5rem;
    }

    .screen-frame {
        padding: 0.75rem;
    }

    .screen {
        min-height: 300px;
        padding: 1rem;
    }

    .search-bar {
        grid-template-columns: 1fr;
    }

    .search-bar button {
        width: 100%;
    }
}
</style>