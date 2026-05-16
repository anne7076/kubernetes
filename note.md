## Kubernetes Concepts

### Basic Concepts

- container: the runtime environment for an application, which includes the application code and its dependencies
- pod: a group of one or more containers that are deployed together on the same host and share the same network namespace, the pod is ephemeral and gets a dynamic IP address assigned to it, and the containers within the pod can communicate with each other using localhost.
- node : can be physical or virtual machine and runs multiple pods, providing the necessary resources for them to run
- cluster : a set of nodes with at least one master node (control plane) that manages the cluster and worker nodes that run the applications. the control plane is responsible for maintaining the desired state of the cluster, it consists of components such as the API server, scheduler, and controller manager.
- namespace : a virtual cluster within a Kubernetes cluster that provides a way to divide cluster resources between multiple users or teams, allowing for better organization and resource management.

### Advanced Concepts

- service: an abstraction that defines a logical set of pods and a policy by which to access them, often used to expose an application running on a set of pods as a network service
- deployment : a higher-level abstraction that manages the lifecycle of a set of pods, ensuring that the desired number of replicas are running and providing features such as rolling updates and rollbacks

- ingress : a collection of rules that allow inbound connections to reach the cluster services, it provides a way to expose HTTP and HTTPS routes from outside the cluster to services within the cluster.
- configmap : a Kubernetes object that allows you to store and manage non-confidential configuration data in key-value pairs, which can be consumed by pods and other Kubernetes resources.
- secret : a Kubernetes object that allows you to store and manage sensitive information, such as passwords, OAuth tokens, and SSH keys, in a secure way, which can be consumed by pods and other Kubernetes resources.
- volume : a Kubernetes object that provides a way to store data that can be accessed by pods, it can be used for persistent storage or for sharing data between pods. it can be backed by different types of storage, such as local disk, network storage, or cloud storage and is attached to the cluster.
- statefulset : a Kubernetes object that manages the deployment and scaling of a set of pods, and provides guarantees about the ordering and uniqueness of the pods, it is used for applications that require stable network identities and persistent storage, such as databases.
- daemonset : a Kubernetes object that ensures that a copy of a pod is running on each node in the cluster, it is used for applications that need to run on every node, such as monitoring or logging agents.
