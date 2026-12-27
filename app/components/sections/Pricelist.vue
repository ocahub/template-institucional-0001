<script setup lang="ts">
import TButton from '~/components/TButton.vue'
// Preços em linhas: nome, o que inclui e o valor, cada linha levando à página do plano.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="o-sec o-bg-branco">
    <div class="o-wrap o-aside">
      <div><TTitle tag="h2" class="o-h2" path="title" :value="p.title" /><RhText tag="p" class="o-muted i-pre" path="text" :value="p.text" ph="Texto (opcional)" ml /><OcaButton v-if="p.button" :link="p.link" tone="claro" source="planos">{{ company.text(p.button) }}</OcaButton></div>
      <div class="o-lines">
        <component :is="editing || !it.link ? 'div' : TButton" v-for="(it, i) in p.items" :key="i" :link="editing ? undefined : it.link" source="planos" class="o-price">
          <span><RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Plano" /><RhText tag="small" :path="`items.${i}.text`" :value="it.text" ph="O que inclui" /></span><RhText tag="strong" :path="`items.${i}.price`" :value="it.price" ph="R$ 0,00" />
        </component>
      </div>
    </div>
  </section>
</template>
