<script setup lang="ts">
// Ilustrações dos sistemas (visual Oca): busca de imóveis, ordem de serviço, mapa astral e áreas de atuação.
defineProps<{ kind?: string | null }>()
</script>

<template>
  <div v-if="kind === 'imoveis'" class="o-art o-art--imob" aria-hidden="true">
    <div class="o-art__search"><span>Comprar · 2 quartos · perto do metrô</span><b>Buscar</b></div>
    <div class="o-art__two">
      <div><svg viewBox="0 0 190 110"><rect width="190" height="110" fill="#DCE9E0" /><rect x="40" y="30" width="50" height="80" class="o-fill-verde" /><rect x="96" y="50" width="56" height="60" class="o-fill-barro" /><path d="M50 42h10v10H50zM70 42h10v10H70zM50 64h10v10H50zM70 64h10v10H70zM106 62h12v12h-12zM130 62h12v12h-12z" class="o-fill-claro" /></svg><p><b>Apartamento</b>2 quartos, 1 vaga</p></div>
      <div><svg viewBox="0 0 190 110"><rect width="190" height="110" fill="#F4E3D3" /><ellipse cx="150" cy="120" rx="80" ry="36" class="o-fill-verde" /><path d="M42 64l46-34 46 34z" class="o-fill-terra" /><rect x="54" y="64" width="68" height="46" fill="#fff" /><rect x="80" y="78" width="18" height="32" class="o-fill-barro" /></svg><p><b>Casa</b>3 quartos, quintal</p></div>
    </div>
  </div>
  <div v-else-if="kind === 'producao'" class="o-art o-art--card" aria-hidden="true">
    <h4>Ordem de serviço</h4><p>Folder A4, 4 cores, 2 dobras</p>
    <div v-for="r in [['Pré-impressão', 'pronta', 100, 'verde'], ['Impressão offset', 'em máquina', 58, 'mostarda'], ['Acabamento', 'na fila', 0, 'verde'], ['Expedição', 'na fila', 0, 'verde']]" :key="String(r[0])" class="o-art__bar"><span>{{ r[0] }}<b>{{ r[1] }}</b></span><i><u :class="`o-bg-${r[3]}`" :style="{ width: `${r[2]}%` }" /></i></div>
  </div>
  <svg v-else-if="kind === 'mapa'" viewBox="0 0 320 320" class="o-art--mapa" aria-hidden="true"><g fill="none" class="o-stroke-mostarda" stroke-width="2"><circle cx="160" cy="160" r="150" /><circle cx="160" cy="160" r="118" /><circle cx="160" cy="160" r="52" /><path d="M160 10v32M235 30l-16 28M290 85l-28 16M310 160h-32M290 235l-28-16M235 290l-16-28M160 310v-32M85 290l16-28M30 235l28-16M10 160h32M30 85l28 16M85 30l16 28" /><path d="M160 42v66M160 212v66M42 160h66M212 160h66" stroke-dasharray="3 7" /></g><path d="M78 112L236 90L214 250L96 214Z" fill="none" class="o-stroke-barro" stroke-width="3" stroke-linejoin="round" /><path d="M78 112L214 250M236 90L96 214" stroke="#8FBF9C" stroke-width="2" /><circle cx="78" cy="112" r="10" class="o-fill-barro" /><circle cx="236" cy="90" r="14" class="o-fill-mostarda" /><circle cx="214" cy="250" r="9" fill="#8FBF9C" /><circle cx="96" cy="214" r="11" class="o-fill-claro" /></svg>
  <div v-else-if="kind === 'areas'" class="o-art o-art--areas" aria-hidden="true"><h4>Áreas de atuação</h4><p v-for="t in ['Direito empresarial', 'Direito imobiliário', 'Família e sucessões', 'Direito trabalhista']" :key="t">{{ t }}</p></div>
</template>
