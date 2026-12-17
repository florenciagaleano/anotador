'use client';
// Anuncios con AdMob. Solo hacen algo dentro de la app Android (Capacitor); en la web no hacen nada.
// Reglas: banner solo en el inicio (lejos de los botones de juego), intersticial solo al
// terminar una partida y con pausa mínima (anuncios-config.ts). Consentimiento con UMP antes de pedir anuncios.
import { Capacitor } from '@capacitor/core';
import { storageKey } from './app';
import { idsAnuncios, puedeMostrarIntersticial } from './anuncios-config';

const ids = idsAnuncios({
  banner: process.env.NEXT_PUBLIC_ADMOB_BANNER_ID,
  intersticial: process.env.NEXT_PUBLIC_ADMOB_INTERSTITIAL_ID,
});
const CLAVE_ULTIMO = storageKey('ultimo-intersticial');

type AdMobModulo = typeof import('@capacitor-community/admob');
let modulo: Promise<AdMobModulo | null> | null = null;
let intersticialListo = false;
let opcionesPrivacidad = false;
/** Si la pantalla con banner sigue abierta. Evita que un banner pendiente aparezca sobre el tablero. */
let bannerPedido = false;
const avisos = new Set<() => void>();

function nativo(): boolean {
  return typeof window !== 'undefined' && Capacitor.isNativePlatform();
}

async function preparar(m: AdMobModulo) {
  try {
    await m.AdMob.prepareInterstitial({ adId: ids.intersticial, isTesting: ids.prueba });
    intersticialListo = true;
  } catch {
    intersticialListo = false;
  }
}

/** Pide consentimiento (si hace falta) e inicia el SDK. Se llama una sola vez. */
export function iniciarAnuncios(): Promise<AdMobModulo | null> {
  if (!nativo()) return Promise.resolve(null);
  modulo ??= (async () => {
    try {
      const m = await import('@capacitor-community/admob');
      const { AdMob, AdmobConsentStatus, BannerAdPluginEvents, InterstitialAdPluginEvents } = m;
      let info = await AdMob.requestConsentInfo();
      if (info.status === AdmobConsentStatus.REQUIRED && info.isConsentFormAvailable) {
        info = await AdMob.showConsentForm();
      }
      opcionesPrivacidad = String(info.privacyOptionsRequirementStatus) === 'REQUIRED';
      avisos.forEach((f) => f());
      if (!info.canRequestAds) return null;
      await AdMob.initialize({ initializeForTesting: ids.prueba });
      await AdMob.addListener(BannerAdPluginEvents.SizeChanged, (t) => {
        document.documentElement.style.setProperty('--alto-banner', `${Math.ceil(t.height)}px`);
      });
      await AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => void preparar(m));
      await preparar(m);
      return m;
    } catch {
      return null; // Sin anuncios no se rompe nada.
    }
  })();
  return modulo;
}

export async function mostrarBanner(): Promise<void> {
  bannerPedido = true;
  const m = await iniciarAnuncios();
  if (!m || !bannerPedido) return;
  try {
    await m.AdMob.showBanner({
      adId: ids.banner,
      isTesting: ids.prueba,
      adSize: m.BannerAdSize.ADAPTIVE_BANNER,
      position: m.BannerAdPosition.BOTTOM_CENTER,
    });
    // Si mientras cargaba la persona ya se fue del inicio, lo sacamos.
    if (!bannerPedido) await m.AdMob.removeBanner();
  } catch {
    // nada
  }
}

export async function ocultarBanner(): Promise<void> {
  bannerPedido = false;
  if (!modulo) return;
  const m = await modulo;
  try {
    await m?.AdMob.removeBanner();
  } catch {
    // nada
  }
  document.documentElement.style.setProperty('--alto-banner', '0px');
}

/** Llamalo cuando la persona pasa de una partida terminada a la siguiente (pausa natural). */
export async function alTerminarPartida(): Promise<void> {
  const m = await iniciarAnuncios();
  if (!m || !intersticialListo) return;
  let ultimo: number | null = null;
  try {
    const v = localStorage.getItem(CLAVE_ULTIMO);
    ultimo = v === null ? null : Number(v);
  } catch {
    // nada
  }
  const ahora = Date.now();
  if (!puedeMostrarIntersticial(ahora, ultimo)) return;
  try {
    intersticialListo = false;
    await m.AdMob.showInterstitial();
    localStorage.setItem(CLAVE_ULTIMO, String(ahora));
  } catch {
    void preparar(m);
  }
}

/** Si la persona está en una región donde tiene que poder cambiar su consentimiento (UE/RU), true. */
export function hayOpcionesPrivacidad(): boolean {
  return opcionesPrivacidad;
}

export function alCambiarOpcionesPrivacidad(f: () => void): () => void {
  avisos.add(f);
  return () => avisos.delete(f);
}

export async function abrirOpcionesPrivacidad(): Promise<void> {
  const m = await iniciarAnuncios();
  try {
    await (m ?? (await import('@capacitor-community/admob'))).AdMob.showPrivacyOptionsForm();
  } catch {
    // nada
  }
}
