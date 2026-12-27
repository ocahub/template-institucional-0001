<script setup lang="ts">
// Três cartões grandes com o botão encaixado no canto recortado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec">
    <div class="o-wrap">
      <OcaHead :p="p" />
      <div class="o-grid3">
        <article v-for="(it, i) in p.items" :key="i" class="o-way" :class="`o-bg-${it.color || 'branco'}`">
          <TIcon :name="it.icon" />
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="i-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <div v-if="it.button" class="o-way__cut"><TButton :link="it.link" source="cartoes">{{ company.text(it.button) }} ›</TButton></div>
        </article>
      </div>
    </div>
  </section>
</template>
