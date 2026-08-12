## demo app - Introduction to Orchestration with Docker Compose and Kubernetes

This demo app shows a simple user profile app set up using

- index.html with pure js and css styles
- nodejs backend with express module
- postgres for data storage

All components are docker-based

### With Docker Compose

pre-requisite: docker and docker-compose installed

#### To start the application

Step 1: start postgres and nodejs backend

```bash
    docker-compose -f ./web-app/src/docker-compose.yaml up
```

Step 2: Go to http://localhost:3000 to see the app

#### To stop the application

```bash
    docker-compose -f ./web-app/src/docker-compose.yaml down
```

### With Kubernetes

this demo uses kind to create a local kubernetes cluster. You can also use minikube or any other local kubernetes cluster.
pre-requisite: kind installed

#### To start the application

```bash
    # start kind cluster with config
    kind create cluster --config=./cluster.k8s.yaml

    # deploy the database and its config
    kubectl apply -f ./database/

    # deploy 2 instances of the app and its config
    kubectl apply -f ./web-app/

    # to enable access from localhost to the app
    kubectl port-forward service/web-server 3000:3000

    # Go to
    echo http://localhost:3000 to see the app !
```

#### To stop the application

```bash
    # delete the cluster
    kind delete cluster
```

## Resources

- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)
- [Kind documentation](https://kind.sigs.k8s.io/docs/user/quick-start/)
- [My notes on Kubernetes](./resources/note.md)

## License: MIT License
