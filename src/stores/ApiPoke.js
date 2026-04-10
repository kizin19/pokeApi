import {definestore} from 'pinia'
import {ref, computed} from 'vue'

export const useApiPoke = defineStore('ApiPoke', () => {
    const pokeData = ref([])
    const pokeName = ref('')
    const pokeId = ref('')
    const pokeType = ref('')
    const pokeImg = ref('')})

const getPokeName = computed((name) => pokeName.value=pokeName.value.toLowerCase().filter((poke) => poke.name === name));
const getPokeData = computed(() => pokeData.value)
const getPokeId = computed(() => pokeId.value)
const getPokeType = computed(() => pokeType.value)
const getPokeImg = computed(() => pokeImg.value)