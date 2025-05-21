<script setup lang="ts">
import { askAvailableRoom } from '@/services/socket';
import { ref } from 'vue';

const emit = defineEmits(['close','createSalon','joinSalon'])
const salonCode = ref('')
const handleCreateSalon = () =>{
  emit('createSalon')
}
const handleSubmit = async () => {

    console.log("handle submit")

    const codeSalon = document.getElementById("codeSalon")  as HTMLInputElement;
    codeSalon.setCustomValidity("");

    const available_room: Array<number> = await askAvailableRoom();

    console.log(available_room)
    if(available_room.includes(parseInt(salonCode.value)))
    {
      emit('joinSalon', salonCode.value)
    }else{

      codeSalon.setCustomValidity("This room does not exist.");
      codeSalon.reportValidity();
    }


};

const clearValidity = () => {
  const codeSalon = document.getElementById("codeSalon") as HTMLInputElement;
  codeSalon.setCustomValidity("");
}
</script>

<template>
  <div class="choixNb" v-bind="$attrs">
      <button class="close-btn" @click="emit('close')">×</button>
        <div class="titre">
          <p>Rejoindre le salon avec le code</p>
          <form @submit.prevent="handleSubmit">
          <input
            v-model="salonCode"
            class="inp1"
            name="codeSalon"
            id="codeSalon"
            type="text"
            placeholder="Entrez le code du salon"
            maxlength="6"
            pattern="[A-Za-z0-9]+"
            @input="clearValidity"
            required
            >
              <button type="submit" class="submit-btn">Rejoindre</button>
            </form>
        </div>
    <div class="else">
      <p class="else1">OU</p>
      <button class="buttonCreate" @click="handleCreateSalon"> Créer un salon </button>
    </div>
</div>
</template>

<style scoped>
.choixNb{
  display: flex;
  flex-direction: column;

}
.titre{
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}
.else1{
  display: flex;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}
.else{
  display: flex;
  flex-direction: column;
}
.buttonCreate , .submit-btn{
  background-color: #974575;
  color: white;
  border: none;
  height: 4rem;
  width: 100%;
  font-size: 1.2rem;
  transition: all 0.5s ease;
  cursor: pointer;
}
.buttonCreate:hover, .submit-btn:hover {
  background-color: #6c157e;
}
.close-btn {
  cursor: pointer;
  position: absolute;
  top: -2rem;
  right: -4.5rem;
  background: transparent;
  border: none;
  color: white;
  font-size: 3rem;
  cursor: pointer;
}
.inp1 {
  font-size: 1.2rem;
  border-radius: 4px;
  text-align: center;
}

@media (max-width: 600px) {
  .inp1{
    padding: 0.2rem 0rem;
  }
}

</style>
