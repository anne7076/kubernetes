# TP4 : Orchestration avec Kubernetes

## Introduction

Ce rapport présente la mise en œuvre d'une architecture micro-services orchestrée par Kubernetes (K8s) dans le cadre du TP4. L'objectif est de déployer une application web Node.js communiquant avec une base de données PostgreSQL, tout en intégrant un serveur d'authentification Keycloak.

## 1. Environnement de travail : Kind

Pour ce projet, nous utilisons **Kind (Kubernetes in Docker)**, un outil permettant de faire tourner des clusters Kubernetes locaux en utilisant des conteneurs Docker comme "nœuds".

### Configuration du Cluster

Le fichier [cluster.k8s.yaml](cluster.k8s.yaml) définit la topologie du cluster :

- **Nodes** : Un nœud de contrôle (control-plane) et deux nœuds de travail (workers).
- **Ingress/Exposition** : Utilisation de `extraPortMappings` sur le nœud de contrôle pour mapper le port **31000** du conteneur vers l'hôte, permettant ainsi l'accès externe aux services de type `NodePort`.

COMMANDE DE CRÉATION DU CLUSTER :

```bash
    kind create cluster --config=./cluster.k8s.yaml
```

## 2. Concepts Fondamentaux Kubernetes Utilisés

Au cours de ce TP, nous avons manipulé les primitives essentielles de Kubernetes :

- **Pods & Deployments** : Gestion du cycle de vie des conteneurs applicatifs (web-server et keycloak) en garantissant la haute disponibilité via des replicas.
- **StatefulSet** : Utilisé pour la base de données PostgreSQL afin de garantir une identité réseau stable et une persistance des données robuste.
- **Services** :
  - `ClusterIP` pour les communications internes (ex: app vers DB).
  - `NodePort` pour l'exposition vers l'extérieur (ex: accès au serveur web).
- **PersistentVolumes (PV) & PersistentVolumeClaims (PVC)** : Pour la persistance des données de PostgreSQL, utilisant la classe de stockage `standard` (local-path) avec le mode `ReadWriteOnce`.
- **ConfigMaps & Secrets** : Centralisation de la configuration (hôtes, ports) et protection des données sensibles (mots de passe DB, identifiants admin Keycloak).

## 3. Architecture et Fonctionnement Global

Le système repose sur la synergie de trois composants principaux :

1. **La Base de Données (PostgreSQL)** : Déployée en mode StatefulSet, elle assure le stockage persistant. L'application web y accède via le service interne `db-service`.

COMMANDE DE DÉPLOIEMENT :

```bash
    kubectl apply -f ./database/
```

2. **Le Serveur d'Authentification (Keycloak)** : Basé sur l'image `postgres:15-alpine` pour plus de légèreté, il est configuré via des variables d'environnement pour gérer l'identité des utilisateurs.

COMMANDE DE DÉPLOIEMENT :

```bash
    kubectl apply -f ./keycloak/
```

3. **L'Application Web (Frontend/Backend)** : Une application Node.js légère qui communique avec PostgreSQL pour la gestion des profils.
   L'Image Docker est construite localement avec `./web-app/src` et déployée via un `Deployment` avec 2 replicas pour assurer la résilience.

COMMANDE DE DÉPLOIEMENT :

```bash
    kubectl apply -f ./web-app/
```

### Interaction des composants

Tout le trafic est orchestré de manière déclarative. Les `ConfigMaps` permettent de modifier le comportement des services sans reconstruire les images Docker. La communication entre le serveur web et Keycloak/PostgreSQL se fait via les DNS internes de Kubernetes (services), assurant ainsi une abstraction totale de l'infrastructure physique.

## Conclusion

Le TP4 a permis de démontrer la puissance de Kubernetes pour la gestion des conteneurs. L'utilisation de Kind facilite grandement le développement local, tandis que l'intégration de PostgreSQL et Keycloak simule un environnement de production réaliste où la sécurité et la persistance sont cruciales.
