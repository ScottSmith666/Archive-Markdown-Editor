<script setup>
import {useI18nStore} from "../../store/i18n";
import {useSettingsManStore} from "../../store/settings-man";

const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();
</script>
<template>
    <div class="element-in-center">
        <!--AME图标-->
        <div class="icon">
            <svg class="icon nav-ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
                <rect rx="230" fill="rgba(255, 255, 255, 0)"/>
                <path fill-rule="evenodd" fill="#16181A" d="M288 712 L466 206 L558 206 L736 712 L644 712 L617 636 L407 636 L380 712 Z M428 576 L596 576 L512 337 Z"/>
                <rect x="230" y="134" width="412" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="234" width="288" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="617" y="234" width="289" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="330" width="254" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="651" y="330" width="255" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="426" width="220" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="685" y="426" width="221" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="522" width="187" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="718" y="522" width="188" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="618" width="153" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="752" y="618" width="154" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="746" width="586" height="32" rx="16" fill="#A9B3BB"/>
                <rect x="118" y="842" width="442" height="32" rx="16" fill="#A9B3BB"/>
                <g fill="#42B883"><rect x="118" y="133" width="64" height="13" rx="6"/><rect x="118" y="154" width="64" height="13" rx="6"/><rect x="133" y="118" width="13" height="64" rx="6"/><rect x="154" y="118" width="13" height="64" rx="6"/></g>
                <g transform="translate(334,712) rotate(-70.62)"><rect x="4" y="-28" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="-28" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="4" y="16" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="16" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="2" y="-17" width="530.3953765647127" height="34" fill="#98A3AA"/><rect x="3" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="24" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="45" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="66" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="87" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="108" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="129" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="150" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="171" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="192" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="213" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="234" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="255" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="276" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="297" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="318" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="339" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="360" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="381" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="402" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="423" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="444" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="465" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="486" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="507" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="528" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="2" y="-1.5" width="530.3953765647127" height="3" fill="#6F7A81"/><rect x="-9" y="-30" width="16" height="60" rx="6" fill="#BFC7CD"/></g>
                <g transform="translate(690,712) rotate(-109.38)"><rect x="4" y="-28" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="-28" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="4" y="16" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="16" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="2" y="-17" width="530.3953765647127" height="34" fill="#98A3AA"/><rect x="3" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="24" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="45" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="66" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="87" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="108" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="129" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="150" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="171" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="192" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="213" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="234" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="255" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="276" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="297" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="318" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="339" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="360" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="381" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="402" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="423" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="444" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="465" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="486" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="507" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="528" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="2" y="-1.5" width="530.3953765647127" height="3" fill="#6F7A81"/><rect x="-9" y="-30" width="16" height="60" rx="6" fill="#BFC7CD"/></g>
                <path d="M474 204 L512 248 L550 204" fill="none" stroke="#98A3AA" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
                <path d="M483 206 L512 240 L541 206" fill="none" stroke="#DDE2E6" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
                <rect x="494" y="192" width="36" height="20" rx="9" fill="#A6B0B7"/>
                <g transform="translate(690,712) rotate(-109.38)"><rect x="191" y="-34" width="112" height="68" rx="16" fill="#82B5AC"/><rect x="191" y="-34" width="112" height="16" rx="8" fill="#6A9C93"/><rect x="231" y="-18" width="32" height="38" rx="9" fill="#6A9C93"/></g><rect x="597" y="541" width="22" height="34" rx="7" fill="#82B5AC"/><path d="M584 615 v-26 a24 24 0 0 1 48 0 v26" fill="none" stroke="#42B883" stroke-width="14"/><rect x="568" y="609" width="80" height="72" rx="15" fill="#42B883"/><circle cx="608" cy="635" r="10" fill="#FFFFFF"/><rect x="602" y="639" width="12" height="22" rx="6" fill="#FFFFFF"/>
            </svg>
        </div>
        <!--打开帮助快捷键提示-->
        <div class="container fonts">
            <div class="explain">
                {{ i18nStore.langPackage[settingsManStore.lang].defaultPage.activateHotKey }}
            </div>
            <div style="height: calc(10px * var(--ui-font-scale));"></div>
            <div class="hotkeys-container">
                <div class="hotkey">Ctrl</div>
                /
                <div class="hotkey">⌘</div>
                <div class="hotkey">⇧</div>
                <div class="hotkey">H</div>
            </div>
            <div style="height: calc(10px * var(--ui-font-scale));"></div>
            <div class="explain">
                {{ i18nStore.langPackage[settingsManStore.lang].defaultPage.motivation }}
            </div>
        </div>
    </div>
</template>
<style scoped>
@import "./styles/default-page.css";
</style>
