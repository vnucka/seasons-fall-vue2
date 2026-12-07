<script setup>
/**
 * Кнопка-снежинка постоянного снегопада: включает и выключает снег, горит, пока режим включён.
 * Включение прерывает снег «на время»; выключение мягкое — оставшиеся снежинки долетают.
 * Состояние общее с <SnowFall> и хуком useSnowFall() на всё приложение.
 */
import SnowButton from './SnowButton.vue';
import {useSnowFall} from './useFall.js';

defineProps({
	/** Подпись под снежинкой; без неё кнопка — только снежинка. */
	label: {type: String, default: undefined},
	/** Подсказка и доступное имя кнопки. */
	title: {type: String, default: 'Снег'},
	/** Размер снежинки, px. */
	size:  {type: Number, default: undefined},
});

const {isEnabled, toggle} = useSnowFall();
</script>

<template>
	<SnowButton
		:is-active="isEnabled"
		:label="label"
		:title="title"
		:size="size"
		@click="toggle"
	/>
</template>
