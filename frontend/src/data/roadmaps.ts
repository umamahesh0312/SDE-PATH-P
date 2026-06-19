// src/data/roadmaps.ts — REPLACE ENTIRE FILE
// Removed icon fields — icons now handled by MUI icons in RoadmapPage.tsx
// Added resourceId to every leaf topic for navigation to /learn/:resourceId
// Added description field to root node for the InfoBox

export interface RoadmapNode {
  id: string;
  label: string;
  resourceId?: string;
  description?: string;   // ← used in InfoBox for root node only
  children?: RoadmapNode[];
}

export interface Roadmap {
  title: string;
  root: RoadmapNode;
}

export const roadmaps: Record<string, Roadmap> = {

  dsa: {
    title: 'Data Structures & Algorithms',
    root: {
      id: 'dsa',
      label: 'Data Structures & Algorithms',
      description: 'DSA is the foundation of computer science. It covers how data is organized, stored, and manipulated efficiently — essential for cracking coding interviews and building performant software.',
      children: [
        {
          id: 'basics', label: 'Programming Basics',
          children: [
            { id: 'vars',      label: 'Variables & Types',   resourceId: 'variables' },
            { id: 'loops',     label: 'Loops & Conditions',  resourceId: 'loops' },
            { id: 'funcs',     label: 'Functions',           resourceId: 'functions' },
            { id: 'recursion', label: 'Recursion',           resourceId: 'recursion' },
          ],
        },
        {
          id: 'arrays', label: 'Arrays & Strings',
          children: [
            { id: 'arrmanip', label: 'Array Manipulation', resourceId: 'array-manipulation' },
            { id: 'sliding',  label: 'Sliding Window',     resourceId: 'sliding-window' },
            { id: 'twoptr',   label: 'Two Pointers',       resourceId: 'two-pointers' },
            { id: 'strparse', label: 'String Parsing',     resourceId: 'string-parsing' },
          ],
        },
        {
          id: 'linked', label: 'Linked Lists',
          children: [
            { id: 'singly',   label: 'Singly Linked',        resourceId: 'singly-linked-list' },
            { id: 'doubly',   label: 'Doubly Linked',        resourceId: 'doubly-linked-list' },
            { id: 'fastslow', label: 'Fast & Slow Pointers', resourceId: 'fast-slow-pointers' },
          ],
        },
        {
          id: 'stackqueue', label: 'Stacks & Queues',
          children: [
            { id: 'stack', label: 'Stack Operations', resourceId: 'stacks' },
            { id: 'queue', label: 'Queue Operations', resourceId: 'queues' },
            { id: 'mono',  label: 'Monotonic Stack',  resourceId: 'monotonic-stack' },
            { id: 'deque', label: 'Deque',            resourceId: 'deque' },
          ],
        },
        {
          id: 'trees', label: 'Trees',
          children: [
            { id: 'bintree',   label: 'Binary Trees',    resourceId: 'binary-trees' },
            { id: 'bst',       label: 'BST',             resourceId: 'bst' },
            { id: 'traversal', label: 'Tree Traversals', resourceId: 'tree-traversals' },
            { id: 'tries',     label: 'Tries',           resourceId: 'tries' },
          ],
        },
        {
          id: 'graphs', label: 'Graphs',
          children: [
            { id: 'bfs',       label: 'BFS',              resourceId: 'bfs' },
            { id: 'dfs',       label: 'DFS',              resourceId: 'dfs' },
            { id: 'dijkstra',  label: 'Dijkstra',         resourceId: 'dijkstra' },
            { id: 'unionfind', label: 'Union Find',       resourceId: 'union-find' },
            { id: 'topo',      label: 'Topological Sort', resourceId: 'topological-sort' },
          ],
        },
        {
          id: 'dp', label: 'Dynamic Programming',
          children: [
            { id: 'memo',     label: 'Memoization', resourceId: 'memoization' },
            { id: 'tab',      label: 'Tabulation',  resourceId: 'tabulation' },
            { id: 'knapsack', label: 'Knapsack',    resourceId: 'knapsack' },
            { id: 'lcs',      label: 'LCS',         resourceId: 'lcs' },
            { id: 'lis',      label: 'LIS',         resourceId: 'lis' },
          ],
        },
      ],
    },
  },

  'system-design': {
    title: 'System Design',
    root: {
      id: 'sd',
      label: 'System Design',
      description: 'System design teaches you how to architect large-scale distributed systems. It covers databases, caching, load balancing, and designing real-world products like Twitter or YouTube.',
      children: [
        {
          id: 'fundamentals', label: 'Fundamentals',
          children: [
            { id: 'cs',      label: 'Client-Server Model',   resourceId: 'client-server' },
            { id: 'rest',    label: 'REST APIs',             resourceId: 'rest-apis' },
            { id: 'http',    label: 'HTTP/HTTPS',            resourceId: 'http-https' },
            { id: 'latency', label: 'Latency vs Throughput', resourceId: 'latency-throughput' },
          ],
        },
        {
          id: 'databases', label: 'Databases',
          children: [
            { id: 'sqlnosql',    label: 'SQL vs NoSQL',  resourceId: 'sql-vs-nosql' },
            { id: 'indexing',    label: 'Indexing',      resourceId: 'db-indexing' },
            { id: 'replication', label: 'Replication',   resourceId: 'replication' },
            { id: 'sharding',    label: 'Sharding',      resourceId: 'sharding' },
          ],
        },
        {
          id: 'scale', label: 'Scalability',
          children: [
            { id: 'hvscale', label: 'Horizontal vs Vertical', resourceId: 'scaling' },
            { id: 'lb',      label: 'Load Balancers',         resourceId: 'load-balancers' },
            { id: 'cdn',     label: 'CDN',                    resourceId: 'cdn' },
            { id: 'cache',   label: 'Caching',                resourceId: 'caching' },
          ],
        },
        {
          id: 'distributed', label: 'Distributed Systems',
          children: [
            { id: 'cap',         label: 'CAP Theorem',        resourceId: 'cap-theorem' },
            { id: 'consistency', label: 'Consistency Models', resourceId: 'consistency' },
            { id: 'mq',          label: 'Message Queues',     resourceId: 'message-queues' },
            { id: 'event',       label: 'Event Driven',       resourceId: 'event-driven' },
          ],
        },
        {
          id: 'realworld', label: 'Real World Design',
          children: [
            { id: 'twitter',  label: 'Design Twitter',  resourceId: 'design-twitter' },
            { id: 'youtube',  label: 'Design YouTube',  resourceId: 'design-youtube' },
            { id: 'uber',     label: 'Design Uber',     resourceId: 'design-uber' },
            { id: 'whatsapp', label: 'Design WhatsApp', resourceId: 'design-whatsapp' },
          ],
        },
      ],
    },
  },

  fullstack: {
    title: 'Full Stack Development',
    root: {
      id: 'fs',
      label: 'Full Stack Development',
      description: 'Full stack development covers both the frontend and backend of web applications — from building user interfaces with React to designing REST APIs, databases, and deploying to the cloud.',
      children: [
        {
          id: 'frontend', label: 'Frontend',
          children: [
            { id: 'html',  label: 'HTML',       resourceId: 'html' },
            { id: 'css',   label: 'CSS',        resourceId: 'css' },
            { id: 'js',    label: 'JavaScript', resourceId: 'javascript' },
            { id: 'react', label: 'React',      resourceId: 'react' },
            { id: 'ts',    label: 'TypeScript', resourceId: 'typescript' },
          ],
        },
        {
          id: 'backend', label: 'Backend',
          children: [
            { id: 'node',    label: 'Node.js',        resourceId: 'nodejs' },
            { id: 'express', label: 'Express',        resourceId: 'express' },
            { id: 'restapi', label: 'REST APIs',      resourceId: 'rest-apis' },
            { id: 'auth',    label: 'Authentication', resourceId: 'authentication' },
          ],
        },
        {
          id: 'database', label: 'Database',
          children: [
            { id: 'mongo',    label: 'MongoDB',         resourceId: 'mongodb' },
            { id: 'sql',      label: 'SQL Basics',      resourceId: 'sql-basics' },
            { id: 'orm',      label: 'ORMs',            resourceId: 'orms' },
            { id: 'dbdesign', label: 'Database Design', resourceId: 'database-design' },
          ],
        },
        {
          id: 'devops', label: 'DevOps',
          children: [
            { id: 'docker', label: 'Docker',           resourceId: 'docker' },
            { id: 'cicd',   label: 'CI/CD',            resourceId: 'cicd' },
            { id: 'cloud',  label: 'Cloud Deployment', resourceId: 'cloud-deployment' },
            { id: 'nginx',  label: 'Nginx',            resourceId: 'nginx' },
          ],
        },
      ],
    },
  },

  'machine-learning': {
    title: 'Machine Learning Fundamentals',
    root: {
      id: 'ml',
      label: 'Machine Learning',
      description: 'Machine learning enables computers to learn from data without being explicitly programmed. It powers recommendation systems, image recognition, language models, and predictive analytics across every industry.',
      children: [
        {
          id: 'math', label: 'Math Foundations',
          children: [
            { id: 'linalg', label: 'Linear Algebra',  resourceId: 'linear-algebra' },
            { id: 'stats',  label: 'Statistics',      resourceId: 'statistics' },
            { id: 'prob',   label: 'Probability',     resourceId: 'probability' },
            { id: 'calc',   label: 'Calculus Basics', resourceId: 'calculus' },
          ],
        },
        {
          id: 'pyml', label: 'Python for ML',
          children: [
            { id: 'numpy',      label: 'NumPy',       resourceId: 'numpy' },
            { id: 'pandas',     label: 'Pandas',      resourceId: 'pandas' },
            { id: 'matplotlib', label: 'Matplotlib',  resourceId: 'matplotlib' },
            { id: 'sklearn',    label: 'Scikit-learn',resourceId: 'scikit-learn' },
          ],
        },
        {
          id: 'algos', label: 'Core Algorithms',
          children: [
            { id: 'linreg',  label: 'Linear Regression', resourceId: 'linear-regression' },
            { id: 'dectree', label: 'Decision Trees',    resourceId: 'decision-trees' },
            { id: 'svm',     label: 'SVM',               resourceId: 'svm' },
            { id: 'kmeans',  label: 'K-Means',           resourceId: 'kmeans' },
          ],
        },
        {
          id: 'nn', label: 'Neural Networks',
          children: [
            { id: 'percep',   label: 'Perceptrons',     resourceId: 'perceptrons' },
            { id: 'backprop', label: 'Backpropagation', resourceId: 'backpropagation' },
            { id: 'cnn',      label: 'CNNs',            resourceId: 'cnns' },
            { id: 'rnn',      label: 'RNNs',            resourceId: 'rnns' },
          ],
        },
        {
          id: 'mlops', label: 'MLOps',
          children: [
            { id: 'eval',       label: 'Model Evaluation',      resourceId: 'model-evaluation' },
            { id: 'hyperparam', label: 'Hyperparameter Tuning', resourceId: 'hyperparameter-tuning' },
            { id: 'deploy',     label: 'Model Deployment',      resourceId: 'model-deployment' },
          ],
        },
      ],
    },
  },

  'cloud-devops': {
    title: 'Cloud & DevOps',
    root: {
      id: 'cd',
      label: 'Cloud & DevOps',
      description: 'Cloud and DevOps engineering focuses on automating infrastructure, deploying applications reliably, and managing scalable cloud environments using tools like Docker, Kubernetes, and AWS.',
      children: [
        {
          id: 'linux', label: 'Linux Basics',
          children: [
            { id: 'filesystem', label: 'File System',        resourceId: 'linux-filesystem' },
            { id: 'shell',      label: 'Shell Scripting',    resourceId: 'shell-scripting' },
            { id: 'perms',      label: 'Permissions',        resourceId: 'linux-permissions' },
            { id: 'proc',       label: 'Process Management', resourceId: 'process-management' },
          ],
        },
        {
          id: 'containers', label: 'Containers',
          children: [
            { id: 'dockerbasics', label: 'Docker Basics',        resourceId: 'docker' },
            { id: 'dockerfile',   label: 'Dockerfile',           resourceId: 'dockerfile' },
            { id: 'compose',      label: 'Docker Compose',       resourceId: 'docker-compose' },
            { id: 'registry',     label: 'Container Registries', resourceId: 'container-registries' },
          ],
        },
        {
          id: 'k8s', label: 'Orchestration',
          children: [
            { id: 'k8sbasics', label: 'Kubernetes Basics', resourceId: 'kubernetes' },
            { id: 'pods',      label: 'Pods & Services',   resourceId: 'k8s-pods' },
            { id: 'helm',      label: 'Helm Charts',       resourceId: 'helm' },
            { id: 'autoscale', label: 'Auto Scaling',      resourceId: 'auto-scaling' },
          ],
        },
        {
          id: 'aws', label: 'Cloud Platforms',
          children: [
            { id: 'awscore', label: 'AWS Core Services', resourceId: 'aws-core' },
            { id: 'iam',     label: 'IAM & Security',    resourceId: 'aws-iam' },
            { id: 's3ec2',   label: 'S3 & EC2',          resourceId: 'aws-s3-ec2' },
            { id: 'lambda',  label: 'Lambda',            resourceId: 'aws-lambda' },
          ],
        },
        {
          id: 'cicd2', label: 'CI/CD',
          children: [
            { id: 'ghactions', label: 'GitHub Actions',   resourceId: 'github-actions' },
            { id: 'jenkins',   label: 'Jenkins',          resourceId: 'jenkins' },
            { id: 'pipeline',  label: 'Pipeline Design',  resourceId: 'pipeline-design' },
            { id: 'bluegreen', label: 'Blue-Green Deploy', resourceId: 'blue-green' },
          ],
        },
      ],
    },
  },

  'advanced-algorithms': {
    title: 'Advanced Algorithms',
    root: {
      id: 'aa',
      label: 'Advanced Algorithms',
      description: 'Advanced algorithms dive deep into complex problem-solving techniques — graph theory, dynamic programming, string algorithms, and optimization methods used in competitive programming and large-scale systems.',
      children: [
        {
          id: 'graphalgo', label: 'Graph Algorithms',
          children: [
            { id: 'bf',   label: 'Bellman-Ford',   resourceId: 'bellman-ford' },
            { id: 'fw',   label: 'Floyd-Warshall', resourceId: 'floyd-warshall' },
            { id: 'mst',  label: 'MST',            resourceId: 'mst' },
            { id: 'flow', label: 'Network Flow',   resourceId: 'network-flow' },
          ],
        },
        {
          id: 'advdp', label: 'Dynamic Programming',
          children: [
            { id: 'bitmask',  label: 'Bitmask DP',  resourceId: 'bitmask-dp' },
            { id: 'interval', label: 'Interval DP', resourceId: 'interval-dp' },
            { id: 'treedp',   label: 'Tree DP',     resourceId: 'tree-dp' },
            { id: 'digitdp',  label: 'Digit DP',    resourceId: 'digit-dp' },
          ],
        },
        {
          id: 'stringalgo', label: 'String Algorithms',
          children: [
            { id: 'kmp',    label: 'KMP',           resourceId: 'kmp' },
            { id: 'rk',     label: 'Rabin-Karp',    resourceId: 'rabin-karp' },
            { id: 'zalgo',  label: 'Z Algorithm',   resourceId: 'z-algorithm' },
            { id: 'suffix', label: 'Suffix Arrays', resourceId: 'suffix-arrays' },
          ],
        },
        {
          id: 'geo', label: 'Computational Geometry',
          children: [
            { id: 'convex',        label: 'Convex Hull',       resourceId: 'convex-hull' },
            { id: 'lineintersect', label: 'Line Intersection', resourceId: 'line-intersection' },
            { id: 'sweep',         label: 'Sweep Line',        resourceId: 'sweep-line' },
          ],
        },
        {
          id: 'optim', label: 'Optimization',
          children: [
            { id: 'greedy', label: 'Greedy Techniques',        resourceId: 'greedy' },
            { id: 'bb',     label: 'Branch & Bound',           resourceId: 'branch-bound' },
            { id: 'approx', label: 'Approximation Algorithms', resourceId: 'approximation' },
          ],
        },
      ],
    },
  },

  'react-frontend': {
    title: 'React & Frontend Engineering',
    root: {
      id: 'rf',
      label: 'React & Frontend Engineering',
      description: 'React and frontend engineering covers building modern, performant user interfaces — from JavaScript fundamentals and React hooks to state management, testing, and production optimization patterns.',
      children: [
        {
          id: 'jsfund', label: 'JS Fundamentals',
          children: [
            { id: 'es6',       label: 'ES6+',             resourceId: 'es6' },
            { id: 'async',     label: 'Promises & Async', resourceId: 'async-js' },
            { id: 'closures',  label: 'Closures',         resourceId: 'closures' },
            { id: 'eventloop', label: 'Event Loop',       resourceId: 'event-loop' },
          ],
        },
        {
          id: 'reactcore', label: 'React Core',
          children: [
            { id: 'jsx',        label: 'JSX',          resourceId: 'jsx' },
            { id: 'components', label: 'Components',   resourceId: 'react-components' },
            { id: 'propsstate', label: 'Props & State',resourceId: 'props-state' },
            { id: 'lifecycle',  label: 'Lifecycle',    resourceId: 'lifecycle' },
          ],
        },
        {
          id: 'hooks', label: 'React Hooks',
          children: [
            { id: 'usestate',    label: 'useState',     resourceId: 'use-state' },
            { id: 'useeffect',   label: 'useEffect',    resourceId: 'use-effect' },
            { id: 'usecontext',  label: 'useContext',   resourceId: 'use-context' },
            { id: 'customhooks', label: 'Custom Hooks', resourceId: 'custom-hooks' },
          ],
        },
        {
          id: 'statemgmt', label: 'State Management',
          children: [
            { id: 'contextapi', label: 'Context API',   resourceId: 'context-api' },
            { id: 'redux',      label: 'Redux Toolkit', resourceId: 'redux' },
            { id: 'zustand',    label: 'Zustand',       resourceId: 'zustand' },
            { id: 'reactquery', label: 'React Query',   resourceId: 'react-query' },
          ],
        },
        {
          id: 'perf', label: 'Performance & Testing',
          children: [
            { id: 'codesplit', label: 'Code Splitting',        resourceId: 'code-splitting' },
            { id: 'lazy',      label: 'Lazy Loading',          resourceId: 'lazy-loading' },
            { id: 'jest',      label: 'Jest',                  resourceId: 'jest' },
            { id: 'rtl',       label: 'React Testing Library', resourceId: 'rtl' },
          ],
        },
      ],
    },
  },

  cybersecurity: {
    title: 'Cybersecurity Essentials',
    root: {
      id: 'cs2',
      label: 'Cybersecurity',
      description: 'Cybersecurity focuses on protecting systems, networks, and data from digital attacks. It covers cryptography, ethical hacking, web vulnerabilities, and secure coding practices used by security engineers worldwide.',
      children: [
        {
          id: 'netbasics', label: 'Networking Basics',
          children: [
            { id: 'tcpip',     label: 'TCP/IP',     resourceId: 'tcp-ip' },
            { id: 'dns2',      label: 'DNS',        resourceId: 'dns' },
            { id: 'httphttps', label: 'HTTP/HTTPS', resourceId: 'http-https' },
            { id: 'firewalls', label: 'Firewalls',  resourceId: 'firewalls' },
          ],
        },
        {
          id: 'crypto', label: 'Cryptography',
          children: [
            { id: 'sym',     label: 'Symmetric Encryption',  resourceId: 'symmetric-encryption' },
            { id: 'asym',    label: 'Asymmetric Encryption', resourceId: 'asymmetric-encryption' },
            { id: 'hashing', label: 'Hashing',               resourceId: 'hashing' },
            { id: 'tls',     label: 'TLS/SSL',               resourceId: 'tls-ssl' },
          ],
        },
        {
          id: 'websec', label: 'Web Security',
          children: [
            { id: 'owasp', label: 'OWASP Top 10', resourceId: 'owasp' },
            { id: 'xss',   label: 'XSS',          resourceId: 'xss' },
            { id: 'csrf',  label: 'CSRF',          resourceId: 'csrf' },
            { id: 'sqli',  label: 'SQL Injection', resourceId: 'sql-injection' },
          ],
        },
        {
          id: 'ethicalhack', label: 'Ethical Hacking',
          children: [
            { id: 'recon',    label: 'Reconnaissance', resourceId: 'reconnaissance' },
            { id: 'scanning', label: 'Scanning',       resourceId: 'network-scanning' },
            { id: 'exploit',  label: 'Exploitation',   resourceId: 'exploitation' },
            { id: 'report',   label: 'Reporting',      resourceId: 'security-reporting' },
          ],
        },
        {
          id: 'securecode', label: 'Secure Coding',
          children: [
            { id: 'inputval', label: 'Input Validation',    resourceId: 'input-validation' },
            { id: 'authbp',   label: 'Auth Best Practices', resourceId: 'auth-best-practices' },
            { id: 'depaudit', label: 'Dependency Auditing', resourceId: 'dependency-auditing' },
          ],
        },
      ],
    },
  },

  'database-engineering': {
    title: 'Database Engineering',
    root: {
      id: 'db',
      label: 'Database Engineering',
      description: 'Database engineering covers designing, optimizing, and scaling data storage systems. From SQL fundamentals and indexing to NoSQL patterns and query optimization for high-traffic production systems.',
      children: [
        {
          id: 'sqlbasics', label: 'SQL Basics',
          children: [
            { id: 'select', label: 'SELECT & Filtering', resourceId: 'sql-select' },
            { id: 'joins',  label: 'JOINs',              resourceId: 'sql-joins' },
            { id: 'agg',    label: 'Aggregations',        resourceId: 'sql-aggregations' },
            { id: 'subq',   label: 'Subqueries',          resourceId: 'subqueries' },
          ],
        },
        {
          id: 'advsql', label: 'Advanced SQL',
          children: [
            { id: 'indexes',      label: 'Indexes',           resourceId: 'db-indexing' },
            { id: 'views',        label: 'Views',             resourceId: 'sql-views' },
            { id: 'stored',       label: 'Stored Procedures', resourceId: 'stored-procedures' },
            { id: 'transactions', label: 'Transactions',      resourceId: 'transactions' },
          ],
        },
        {
          id: 'dbdesign2', label: 'Database Design',
          children: [
            { id: 'norm',        label: 'Normalization', resourceId: 'normalization' },
            { id: 'er',          label: 'ER Diagrams',   resourceId: 'er-diagrams' },
            { id: 'schema',      label: 'Schema Design', resourceId: 'schema-design' },
            { id: 'constraints', label: 'Constraints',   resourceId: 'db-constraints' },
          ],
        },
        {
          id: 'nosql', label: 'NoSQL',
          children: [
            { id: 'mongodb2', label: 'MongoDB',          resourceId: 'mongodb' },
            { id: 'redis',    label: 'Redis',            resourceId: 'redis' },
            { id: 'cassandra',label: 'Cassandra',        resourceId: 'cassandra' },
            { id: 'whynosql', label: 'When to use NoSQL',resourceId: 'nosql-use-cases' },
          ],
        },
        {
          id: 'dbperf', label: 'Performance',
          children: [
            { id: 'queryopt', label: 'Query Optimization', resourceId: 'query-optimization' },
            { id: 'execplan', label: 'Execution Plans',    resourceId: 'execution-plans' },
            { id: 'partition',label: 'Partitioning',       resourceId: 'partitioning' },
            { id: 'repl2',    label: 'Replication',        resourceId: 'replication' },
          ],
        },
      ],
    },
  },

  'mobile-dev': {
    title: 'Mobile App Development',
    root: {
      id: 'mob',
      label: 'Mobile App Development',
      description: 'Mobile development covers building cross-platform iOS and Android applications using React Native — from UI components and navigation to native device features, state management, and app store deployment.',
      children: [
        {
          id: 'rnbasics', label: 'React Native Basics',
          children: [
            { id: 'rnsetup',    label: 'Setup & CLI',     resourceId: 'rn-setup' },
            { id: 'rncomp',     label: 'Core Components', resourceId: 'rn-components' },
            { id: 'stylesheet', label: 'StyleSheet',      resourceId: 'rn-stylesheet' },
            { id: 'flexbox',    label: 'Flexbox',         resourceId: 'flexbox' },
          ],
        },
        {
          id: 'nav', label: 'Navigation',
          children: [
            { id: 'reactnav', label: 'React Navigation', resourceId: 'react-navigation' },
            { id: 'stacknav', label: 'Stack Navigator',  resourceId: 'stack-navigator' },
            { id: 'tabnav',   label: 'Tab Navigator',    resourceId: 'tab-navigator' },
            { id: 'deeplink', label: 'Deep Linking',     resourceId: 'deep-linking' },
          ],
        },
        {
          id: 'statedata', label: 'State & Data',
          children: [
            { id: 'ctx',          label: 'Context API',         resourceId: 'context-api' },
            { id: 'rdx',          label: 'Redux',               resourceId: 'redux' },
            { id: 'asyncstorage', label: 'AsyncStorage',        resourceId: 'async-storage' },
            { id: 'apiint',       label: 'REST API Integration', resourceId: 'rest-apis' },
          ],
        },
        {
          id: 'native', label: 'Native Features',
          children: [
            { id: 'camera', label: 'Camera',             resourceId: 'rn-camera' },
            { id: 'gps',    label: 'GPS & Location',     resourceId: 'rn-location' },
            { id: 'push',   label: 'Push Notifications', resourceId: 'push-notifications' },
            { id: 'perms2', label: 'Permissions',        resourceId: 'rn-permissions' },
          ],
        },
        {
          id: 'mobdeploy', label: 'Deployment',
          children: [
            { id: 'appstore',  label: 'App Store Setup', resourceId: 'app-store' },
            { id: 'playstore', label: 'Play Store Setup',resourceId: 'play-store' },
            { id: 'ota',       label: 'OTA Updates',     resourceId: 'ota-updates' },
            { id: 'mobcicd',   label: 'CI/CD Mobile',    resourceId: 'mobile-cicd' },
          ],
        },
      ],
    },
  },

  'web-security': {
    title: 'Web Security & Penetration Testing',
    root: {
      id: 'ws',
      label: 'Web Security & Penetration Testing',
      description: 'Web security and penetration testing covers offensive and defensive security techniques — identifying vulnerabilities, exploiting systems ethically, and writing professional security reports for real-world applications.',
      children: [
        {
          id: 'recon2', label: 'Recon & Scanning',
          children: [
            { id: 'passiverecon', label: 'Passive Recon',         resourceId: 'passive-recon' },
            { id: 'nmap',         label: 'Nmap',                  resourceId: 'nmap' },
            { id: 'shodan',       label: 'Shodan',                resourceId: 'shodan' },
            { id: 'subdomain',    label: 'Subdomain Enumeration', resourceId: 'subdomain-enum' },
          ],
        },
        {
          id: 'webvulns', label: 'Web Vulnerabilities',
          children: [
            { id: 'sqli2', label: 'SQLi', resourceId: 'sql-injection' },
            { id: 'xss2',  label: 'XSS',  resourceId: 'xss' },
            { id: 'idor',  label: 'IDOR', resourceId: 'idor' },
            { id: 'ssrf',  label: 'SSRF', resourceId: 'ssrf' },
            { id: 'xxe',   label: 'XXE',  resourceId: 'xxe' },
          ],
        },
        {
          id: 'exploitation', label: 'Exploitation',
          children: [
            { id: 'burp',       label: 'Burp Suite',       resourceId: 'burp-suite' },
            { id: 'metasploit', label: 'Metasploit',       resourceId: 'metasploit' },
            { id: 'payload',    label: 'Payload Crafting', resourceId: 'payload-crafting' },
          ],
        },
        {
          id: 'postexploit', label: 'Post Exploitation',
          children: [
            { id: 'privesc', label: 'Privilege Escalation',resourceId: 'privilege-escalation' },
            { id: 'lateral', label: 'Lateral Movement',    resourceId: 'lateral-movement' },
            { id: 'exfil',   label: 'Data Exfiltration',   resourceId: 'data-exfiltration' },
          ],
        },
        {
          id: 'reporting2', label: 'Reporting',
          children: [
            { id: 'vulnrep',     label: 'Vulnerability Reports',resourceId: 'vuln-reports' },
            { id: 'cvss',        label: 'CVSS Scoring',         resourceId: 'cvss' },
            { id: 'remediation', label: 'Remediation Advice',   resourceId: 'remediation' },
          ],
        },
      ],
    },
  },

  microservices: {
    title: 'Microservices Architecture',
    root: {
      id: 'ms',
      label: 'Microservices Architecture',
      description: 'Microservices architecture breaks applications into small, independently deployable services. It covers service communication, API gateways, data management patterns, and observability in distributed systems.',
      children: [
        {
          id: 'mscore', label: 'Core Concepts',
          children: [
            { id: 'monovsmicro', label: 'Monolith vs Microservices',resourceId: 'monolith-vs-micro' },
            { id: 'boundaries',  label: 'Service Boundaries',       resourceId: 'service-boundaries' },
            { id: 'ddd',         label: 'DDD Basics',               resourceId: 'ddd' },
          ],
        },
        {
          id: 'comm', label: 'Communication',
          children: [
            { id: 'rest3', label: 'REST',                     resourceId: 'rest-apis' },
            { id: 'grpc',  label: 'gRPC',                    resourceId: 'grpc' },
            { id: 'mq2',   label: 'Message Queues',           resourceId: 'message-queues' },
            { id: 'eda',   label: 'Event Driven Architecture',resourceId: 'event-driven' },
          ],
        },
        {
          id: 'mesh', label: 'Service Mesh',
          children: [
            { id: 'apigw',     label: 'API Gateway',      resourceId: 'api-gateway' },
            { id: 'svcdisc',   label: 'Service Discovery',resourceId: 'service-discovery' },
            { id: 'msbalance', label: 'Load Balancing',   resourceId: 'load-balancers' },
            { id: 'istio',     label: 'Istio',            resourceId: 'istio' },
          ],
        },
        {
          id: 'datamgmt', label: 'Data Management',
          children: [
            { id: 'dbperservice', label: 'DB per Service', resourceId: 'db-per-service' },
            { id: 'cqrs',         label: 'CQRS',           resourceId: 'cqrs' },
            { id: 'eventsourcing',label: 'Event Sourcing', resourceId: 'event-sourcing' },
            { id: 'saga',         label: 'Saga Pattern',   resourceId: 'saga-pattern' },
          ],
        },
        {
          id: 'obs', label: 'Observability',
          children: [
            { id: 'tracing',     label: 'Distributed Tracing', resourceId: 'distributed-tracing' },
            { id: 'logging',     label: 'Centralized Logging', resourceId: 'centralized-logging' },
            { id: 'healthcheck', label: 'Health Checks',       resourceId: 'health-checks' },
          ],
        },
      ],
    },
  },

  'ai-deep-learning': {
    title: 'AI & Deep Learning',
    root: {
      id: 'ai',
      label: 'AI & Deep Learning',
      description: 'AI and deep learning covers building intelligent systems using neural networks, TensorFlow, and PyTorch. From classical ML to transformers and LLMs — learn to train, evaluate, and deploy production AI models.',
      children: [
        {
          id: 'mlrecap', label: 'ML Recap',
          children: [
            { id: 'supervised',   label: 'Supervised Learning',  resourceId: 'supervised-learning' },
            { id: 'unsupervised', label: 'Unsupervised Learning',resourceId: 'unsupervised-learning' },
            { id: 'metrics',      label: 'Evaluation Metrics',   resourceId: 'model-evaluation' },
          ],
        },
        {
          id: 'dlbasics', label: 'Deep Learning Basics',
          children: [
            { id: 'arch',       label: 'Neural Network Architecture',resourceId: 'neural-networks' },
            { id: 'activation', label: 'Activation Functions',       resourceId: 'activation-functions' },
            { id: 'backprop2',  label: 'Backpropagation',            resourceId: 'backpropagation' },
          ],
        },
        {
          id: 'frameworks', label: 'Frameworks',
          children: [
            { id: 'tf',      label: 'TensorFlow', resourceId: 'tensorflow' },
            { id: 'pytorch', label: 'PyTorch',    resourceId: 'pytorch' },
            { id: 'keras',   label: 'Keras',      resourceId: 'keras' },
            { id: 'hf',      label: 'HuggingFace',resourceId: 'huggingface' },
          ],
        },
        {
          id: 'advmodels', label: 'Advanced Models',
          children: [
            { id: 'cnns2',        label: 'CNNs',         resourceId: 'cnns' },
            { id: 'rnns2',        label: 'RNNs',         resourceId: 'rnns' },
            { id: 'transformers', label: 'Transformers', resourceId: 'transformers' },
            { id: 'gans',         label: 'GANs',         resourceId: 'gans' },
            { id: 'llms',         label: 'LLMs',         resourceId: 'llms' },
          ],
        },
        {
          id: 'prodai', label: 'Production AI',
          children: [
            { id: 'serving',    label: 'Model Serving',   resourceId: 'model-serving' },
            { id: 'onnx',       label: 'ONNX',            resourceId: 'onnx' },
            { id: 'edge',       label: 'Edge Deployment', resourceId: 'edge-deployment' },
            { id: 'monitoring', label: 'Monitoring',      resourceId: 'ml-monitoring' },
          ],
        },
      ],
    },
  },

  'data-engineering': {
    title: 'Data Engineering & Analytics',
    root: {
      id: 'de',
      label: 'Data Engineering & Analytics',
      description: 'Data engineering focuses on building pipelines that collect, transform, and store large volumes of data. It covers SQL, Python, Apache Spark, Kafka, data warehouses, and visualization tools.',
      children: [
        {
          id: 'sqlpy', label: 'SQL & Python',
          children: [
            { id: 'advsql2',  label: 'Advanced SQL',  resourceId: 'advanced-sql' },
            { id: 'pandas2',  label: 'Pandas',        resourceId: 'pandas' },
            { id: 'cleaning', label: 'Data Cleaning', resourceId: 'data-cleaning' },
            { id: 'eda2',     label: 'EDA',           resourceId: 'eda' },
          ],
        },
        {
          id: 'pipelines', label: 'Data Pipelines',
          children: [
            { id: 'etl',     label: 'ETL vs ELT',    resourceId: 'etl-elt' },
            { id: 'airflow', label: 'Apache Airflow', resourceId: 'airflow' },
            { id: 'luigi',   label: 'Luigi',          resourceId: 'luigi' },
            { id: 'prefect', label: 'Prefect',        resourceId: 'prefect' },
          ],
        },
        {
          id: 'bigdata', label: 'Big Data',
          children: [
            { id: 'hadoop', label: 'Hadoop',       resourceId: 'hadoop' },
            { id: 'spark',  label: 'Apache Spark', resourceId: 'spark' },
            { id: 'hive',   label: 'Hive',         resourceId: 'hive' },
            { id: 'kafka',  label: 'Kafka',        resourceId: 'kafka' },
          ],
        },
        {
          id: 'dw', label: 'Data Warehousing',
          children: [
            { id: 'snowflake',  label: 'Snowflake',  resourceId: 'snowflake' },
            { id: 'bq',         label: 'BigQuery',   resourceId: 'bigquery' },
            { id: 'redshift',   label: 'Redshift',   resourceId: 'redshift' },
            { id: 'starschema', label: 'Star Schema', resourceId: 'star-schema' },
          ],
        },
        {
          id: 'viz', label: 'Visualization',
          children: [
            { id: 'tableau',  label: 'Tableau',  resourceId: 'tableau' },
            { id: 'powerbi',  label: 'Power BI', resourceId: 'power-bi' },
            { id: 'metabase', label: 'Metabase', resourceId: 'metabase' },
            { id: 'dbt',      label: 'dbt',      resourceId: 'dbt' },
          ],
        },
      ],
    },
  },

  'devops-iac': {
    title: 'DevOps & Infrastructure as Code',
    root: {
      id: 'iac',
      label: 'DevOps & Infrastructure as Code',
      description: 'DevOps and IaC focuses on automating infrastructure provisioning using tools like Terraform and Ansible. It covers cloud automation, GitOps workflows, and managing infrastructure at scale reliably.',
      children: [
        {
          id: 'iacbasics', label: 'IaC Basics',
          children: [
            { id: 'whatiac',   label: 'What is IaC',               resourceId: 'what-is-iac' },
            { id: 'declvsimp', label: 'Declarative vs Imperative', resourceId: 'declarative-imperative' },
            { id: 'vcsinfra',  label: 'Version Control for Infra', resourceId: 'vcs-infra' },
          ],
        },
        {
          id: 'terraform', label: 'Terraform',
          children: [
            { id: 'hcl',       label: 'HCL Syntax',      resourceId: 'hcl' },
            { id: 'providers', label: 'Providers',        resourceId: 'tf-providers' },
            { id: 'tfstate',   label: 'State Management', resourceId: 'tf-state' },
            { id: 'tfmodules', label: 'Modules',          resourceId: 'tf-modules' },
          ],
        },
        {
          id: 'ansible', label: 'Ansible',
          children: [
            { id: 'playbooks', label: 'Playbooks',    resourceId: 'ansible-playbooks' },
            { id: 'inventory', label: 'Inventory',    resourceId: 'ansible-inventory' },
            { id: 'roles',     label: 'Roles',        resourceId: 'ansible-roles' },
            { id: 'vault',     label: 'Ansible Vault',resourceId: 'ansible-vault' },
          ],
        },
        {
          id: 'cloudauto', label: 'Cloud Automation',
          children: [
            { id: 'cfn',    label: 'AWS CloudFormation',  resourceId: 'cloudformation' },
            { id: 'arm',    label: 'Azure ARM Templates', resourceId: 'arm-templates' },
            { id: 'pulumi', label: 'Pulumi',              resourceId: 'pulumi' },
          ],
        },
        {
          id: 'gitops', label: 'GitOps',
          children: [
            { id: 'argocd',     label: 'ArgoCD',           resourceId: 'argocd' },
            { id: 'flux',       label: 'Flux',             resourceId: 'flux' },
            { id: 'gitopsflow', label: 'GitOps Workflows', resourceId: 'gitops-workflows' },
            { id: 'drift',      label: 'Drift Detection',  resourceId: 'drift-detection' },
          ],
        },
      ],
    },
  },

};