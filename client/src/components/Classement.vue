
<script setup>

</script>

<template>


<h2>
  Classement
</h2>

<div id="classement">
  <div class="column">
    <div class="participant">
    <div class="avatar">
    <img src='/avatar1.png' alt="test" />
    </div>
    <p> 1er  </p>
    <p> Pierre Pliff  </p>
    <p> 52 % </p>
    </div>


    <div class="participant">
    <div class="avatar">
    <img src='/avatar2.png' alt="test" />
    </div>
    <p> 2ème  </p>
    <p> Slalom dd  </p>
    <p> 31 % </p>
    </div>

    <div class="participant">
    <div class="avatar">
    <img src='/avatar3.png' alt="test" />
    </div>
    <p> 3ème  </p>
    <p> Petit Pois  </p>
    <p> 10 % </p>
    </div>

    <div class="participant">
    <div class="avatar">
    <img src='/avatar4.png' alt="test" />
    </div>
    <p> 4ème  </p>
    <p> Infierno  </p>
    <p> 0 % </p>
    </div>
  </div>

  <div class="column">
    <div class="participant">
    <div class="avatar">
    <img src='/avatar5.png' alt="test" />
    </div>
    <p> 5ème  </p>
    <p> Hater du 69  </p>
    <p> 0 % </p>
    </div>


    <div class="participant">
    <div class="avatar">
    <img src='/avatar6.png' alt="test" />
    </div>
    <p> 6ème  </p>
    <p>Amandine du 38 </p>
    <p> 0 % </p>
    </div>

    <div class="participant">
    <div class="avatar">
    <img src='/avatar7.png' alt="test" />
    </div>
    <p> 7ème  </p>
    <p>Feu rouge du 42 </p>
    <p> 0 % </p>
    </div>

    <div class="participant">
    <div class="avatar">
    <img src='/avatar8.png' alt="test" />
    </div>
    <p> 8ème  </p>
    <p> Solange </p>
    <p> 0 % </p>
    </div>


  </div>




</div>

</template>



<style scoped>


h2{
  color: white;
}

#classement{
  display: grid;
  grid-template-columns: 1fr 1fr;

  gap: 1rem;
  color: white;
  justify-content: center;
  margin: 1rem;
}



.participant{
  display: grid;
  align-items: center;
  text-align: center;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.avatar{
  grid-column: 1/2;
  grid-row: 1/3;
  margin-right: 1rem;
  margin-top: 0.5rem;
  width: 8vh;
  height: 8vh;
  border-radius: 50%;
  background: conic-gradient(purple 0% 52%, transparent 52% 100%);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

img{

  width: 7vh;
  height: 7vh;
  border-radius: 50%;
  background-color: white;

}



p:nth-child(2) {
  grid-row: 1/2;
  grid-column: 3/4;
  font-weight: bold;
}

p:nth-child(3) {
  grid-row: 2/3;
  grid-column: 3/4;
}

p:nth-child(4) {
  grid-row: 1/2;
  grid-column: 4/5;
}


</style>
