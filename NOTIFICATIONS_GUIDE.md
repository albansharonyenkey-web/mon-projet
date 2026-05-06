<!-- Instructions pour activer les notifications persistantes -->

## 🔔 Guide des Notifications d'Alarmes

### Comment activer les alarmes avec bruit?

L'app utilise le **Notifications API** du navigateur pour vous alerter même quand vous n'êtes pas dessus:

#### 📱 Sur Android / iOS
1. Ouvre l'app dans Chrome, Firefox ou Safari
2. La première fois, accepte les permissions de notification
3. Configure les paramètres du navigateur:
   - **Chrome**: Paramètres → Notifications → ALBAN-LARM → **Autoriser**
   - **Firefox**: Paramètres → Permissions → Notifications → ALBAN-LARM → **Autoriser**
   - **Safari**: Paramètres → Notifications → ALBAN-LARM → **Autoriser**

#### 💻 Sur Windows / Mac / Linux
1. La première fois, une popup demande l'autorisation
2. Clique sur **Autoriser** ou **Allow**
3. Configure le système:
   - **Windows 10+**: Paramètres → Système → Notifications et actions → Autoriser les notifications
   - **macOS**: Paramètres système → Notifications → Navigateur → Autoriser

### Caractéristiques des alarmes:

✅ **Bruit d'alarme** - Son continu qui relance toutes les 5 secondes
✅ **Vibration** - Le téléphone vibre à l'alarme (Android)
✅ **Notification persistante** - Impossible à ignorer, demande une action
✅ **Arrière-plan** - Fonctionne même si l'app est fermée
✅ **Fond d'écran** - Fonctionne même si le téléphone est en veille
✅ **Autres apps** - Fonctionne même si tu es dans une autre app

### Dépannage

❌ **Pas de notification?**
- Vérifie que tu as donné les permissions
- Redémarre le navigateur
- Essaie un autre navigateur (Chrome, Firefox, Edge)

❌ **Pas de son?**
- Sur iOS: assure-toi que le mode silencieux est désactivé
- Sur Android: vérifie le volume du système
- Sur PC: vérifie le volume global

❌ **Notification sans action?**
- Ouvre l'app et clique sur la notification
- Ou utilise la musique Spotify/YouTube qui se joue automatiquement

### Formats supportés:

**Musiciens/Artistes**: Tous les 13 artistes jouent automatiquement
**Sons**: Web Audio API (synthèse de bruit)
**Vibration**: Android uniquement
**Notification**: Tous les navigateurs modernes
