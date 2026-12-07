<script setup>
/**
 * Кнопка-снежинка: белый кружок тем же контуром, что падает на экране (круглые снежинки слоя). Погасшая кнопка —
 * полупрозрачный кружок цветом текста приложения, горящая — белая снежинка с мягкой подсветкой. В углу может стоять цифра
 * (длительность в секундах), под снежинкой — подпись. Служебная: состояние и действие ей дают SnowFallToggleButton
 * и SnowFallTimedButton.
 * Цвета задаются кастомными свойствами: --seasons-fall-snow-color (горящая снежинка), --seasons-fall-snow-badge-background.
 */
defineProps({
	/** Горит ли кнопка: режим снегопада идёт. */
	isActive: {type: Boolean, default: false},
	/** Цифра в углу снежинки — например, длительность в секундах; без неё угла нет. */
	badge:    {type: [Number, String], default: undefined},
	/** Подпись под снежинкой; без неё кнопка — только снежинка. */
	label:    {type: String, default: undefined},
	/** Подсказка и доступное имя кнопки. */
	title:    {type: String, required: true},
	/** Размер снежинки, px; по умолчанию 40. */
	size:     {type: Number, default: 40},
});

defineEmits(['click']);
</script>

<template>
	<button
		:class="[$style.button, {[$style.isActive]: isActive}]"
		type="button"
		:title="title"
		:aria-label="title"
		:aria-pressed="isActive ? 'true' : 'false'"
		@click="$emit('click')"
	>
		<span
			:class="$style.icon"
			:style="{width: (size + 'px'), height: (size + 'px')}"
		>
			<svg
				:class="$style.flake"
				viewBox="-0.55 -0.55 1.1 1.1"
				aria-hidden="true"
				focusable="false"
			>
				<!-- Снежинка — тот же круглый кружок, которым рисуются снежинки слоя -->
				<circle
					:class="$style.flakeBody"
					cx="0"
					cy="0"
					r="0.42"
				/>
			</svg>
			<span
				v-if="undefined !== badge"
				:class="$style.badge"
			>{{ badge }}</span>
		</span>
		<span
			v-if="label"
			:class="$style.label"
		>{{ label }}</span>
	</button>
</template>

<style module>
.button {
	display: inline-flex;
	flex-direction: column;
	gap: 2px;
	align-items: center;
	padding: 6px;
	border: 0;
	background: none;
	color: inherit;
	font: inherit;
	cursor: pointer;
}

.icon {
	position: relative;
	display: block;
	line-height: 0;
}

.flake {
	display: block;
	width: 100%;
	height: 100%;
	transition: filter 0.2s ease-out;
}

/* Погасшая кнопка — кружок цветом текста приложения, полупрозрачный */
.flakeBody {
	fill: currentColor;
	fill-opacity: 0.4;
	transition: fill 0.2s ease-out, fill-opacity 0.2s ease-out;
}

/* Погасшая кнопка под курсором — снежинка уплотняется */
.button:not(.isActive):hover .flakeBody {
	fill-opacity: 0.65;
}

/* Горящая кнопка — белая снежинка с мягкой подсветкой; тёмная тень под ней оставляет снег видимым на светлой шапке */
.isActive .flake {
	filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35)) drop-shadow(0 0 6px rgba(255, 255, 255, 0.6));
}

.isActive .flakeBody {
	fill: var(--seasons-fall-snow-color, #ffffff);
	fill-opacity: 1;
}

.badge {
	position: absolute;
	top: -4px;
	right: -8px;
	min-width: 16px;
	padding: 0 4px;
	border-radius: 8px;
	background: var(--seasons-fall-snow-badge-background, #c9552b);
	color: #ffffff;
	font-size: 10px;
	font-weight: 700;
	line-height: 1.6;
	text-align: center;
}

.label {
	font-size: 12px;
	line-height: 1.4;
}

.button:focus-visible {
	border-radius: 8px;
	outline: 2px solid var(--seasons-fall-snow-color, #ffffff);
	outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
	.flake,
	.flakeBody {
		transition: none;
	}
}
</style>
