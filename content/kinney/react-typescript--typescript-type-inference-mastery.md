---
title: "استنتاج الأنواع"
lang: ar
source: "https://stevekinney.com/courses/react-typescript/typescript-type-inference-mastery"
---

لعلّك لاحظت أن TypeScript ذكي إلى حدّ كبير في استنتاج الأنواع من تلقاء نفسه. لكن متى تتركه يعمل سحره، ومتى تكون صريحًا؟ فلنتقن فنّ استنتاج الأنواع لنكتب شيفرة React أنظف وأقلّ تكرارًا.

## The Golden Rule (القاعدة الذهبية)

الأمر المهمّ في استنتاج الأنواع هو: **كن صريحًا عند الحدود، ضمنيًّا في التنفيذ**. وماذا يعني ذلك؟ لنرَ ذلك في العمل:

```typescript
// ❌ Over-annotating everything
const MyComponent = () => {
  const [count, setCount]: [number, React.Dispatch<React.SetStateAction<number>>] = useState<number>(0);
  const doubled: number = count * 2;
  const message: string = `Count is ${count}`;

  return <div>{message}</div>;
};

// ✅ Let inference do its job
const MyComponent = () => {
  const [count, setCount] = useState(0); // TypeScript knows it's number
  const doubled = count * 2;              // Inferred as number
  const message = `Count is ${count}`;    // Inferred as string

  return <div>{message}</div>;
};
```

## When TypeScript Already Knows (عندما يكون TypeScript على علم)

يتفاجأ TypeScript بمدى قدرته على استنتاع الأمور من السياق. وإليك المواقف التي يمكنك الوثوق بالاستنتاج فيها:

### Variable Initialization (تهيئة المتغيّرات)

```typescript
// TypeScript infers these perfectly
const name = 'Alice'; // string
const age = 30; // number
const isActive = true; // boolean
const items = [1, 2, 3]; // number[]
const user = { id: 1, name }; // { id: number; name: string }

// Even complex expressions
const doubled = items.map((x) => x * 2); // number[]
const names = users.map((u) => u.name); // string[]
```

### Function Return Types (Sometimes) (أنواع إرجاع الدوال (في بعض الأحيان))

```typescript
// Return type is inferred from implementation
function calculateTotal(items: Item[]) {
  return items.reduce((sum, item) => sum + item.price, 0);
  // TypeScript knows this returns number
}

// React components have inferred return types
const Button = ({ onClick, children }: ButtonProps) => {
  return <button onClick={onClick}>{children}</button>;
  // TypeScript knows this returns JSX.Element
};
```

### Array Methods and Callbacks (توابع المصفوفات والدوال التمريرية)

```typescript
const numbers = [1, 2, 3, 4, 5];

// TypeScript infers all the callback parameters and return types
const doubled = numbers.map((n) => n * 2);
const evens = numbers.filter((n) => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

// Even with objects
const users = [
  { id: 1, name: 'Alice', age: 30 },
  { id: 2, name: 'Bob', age: 25 },
];

const names = users.map((user) => user.name); // string[]
const adults = users.filter((user) => user.age >= 18); // same type as users
```

## When to Be Explicit (متى تكون صريحًا)

الآن لنتحدّث عن المواقف التي ينبغي أن تكتب فيها الأنواع صراحةً:

### Function Parameters (معاملات الدوال)

```typescript
// ❌ This won't work - parameters need types
function greet(name) {
  // Error: Parameter 'name' implicitly has an 'any' type
  return `Hello, ${name}`;
}

// ✅ Always type parameters
function greet(name: string) {
  return `Hello, ${name}`; // Return type is inferred as string
}
```

### Component Props (خصائص المكوّنات)

```typescript
// ❌ Don't rely on inference for props
const Button = ({ onClick, children }) => {  // Any types!
  return <button onClick={onClick}>{children}</button>;
};

// ✅ Always type your props
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

const Button = ({ onClick, children }: ButtonProps) => {
  return <button onClick={onClick}>{children}</button>;
};
```

### Empty Arrays and Objects (المصفوفات والكائنات الفارغة)

```typescript
// ❌ TypeScript can't know what you'll put in here
const items = []; // any[]
items.push('string');
items.push(123); // No error!

// ✅ Be explicit about empty collections
const items: string[] = [];
items.push('string'); // OK
items.push(123); // Error!

// Same with objects
const cache: Record<string, User> = {};
```

### When You Want to Constrain Types (عندما تريد تقييد الأنواع)

```typescript
// You want to ensure this can only be specific values
type Status = 'pending' | 'success' | 'error';

// ❌ Without annotation, it's just string
const status = 'pending'; // string

// ✅ With annotation, it's constrained
const status: Status = 'pending'; // Status

// This prevents mistakes
const status2: Status = 'complete'; // Error!
```

## Advanced Inference Patterns (أنماط الاستنتاج المتقدّمة)

### Const Assertions (تأكيدات const)

أحيانًا تريد من TypeScript أن يكون أكثر تحديدًا:

```typescript
// Without const assertion
const config = {
  endpoint: '/api/users',
  method: 'GET',
};
// Type: { endpoint: string; method: string }

// With const assertion
const config = {
  endpoint: '/api/users',
  method: 'GET',
} as const;
// Type: { readonly endpoint: '/api/users'; readonly method: 'GET' }

// Useful for arrays too
const colors = ['red', 'green', 'blue'] as const;
// Type: readonly ['red', 'green', 'blue']
```

### Contextual Typing (الكتابة السياقية (contextual typing))

يستخدم TypeScript السياق لاستنتاج الأنواع في مواقف كثيرة:

```typescript
// Event handlers in React
<button onClick={e => {
  // TypeScript knows e is MouseEvent<HTMLButtonElement>
  console.log(e.currentTarget.disabled);
}}>
  Click me
</button>

// Array.forEach callbacks
['a', 'b', 'c'].forEach((letter, index) => {
  // TypeScript knows letter is string, index is number
  console.log(`${index}: ${letter.toUpperCase()}`);
});
```

### Generic Inference (استنتاج الأنواع العامة)

TypeScript متفوق في استنتاج الأنواع العامة:

```typescript
// Generic function
function identity<T>(value: T): T {
  return value;
}

// You don't need to specify T
const num = identity(42); // T is inferred as number
const str = identity('hello'); // T is inferred as string

// With React hooks
const [user, setUser] = useState<User | null>(null);
// But if you have an initial value:
const [count, setCount] = useState(0); // Generic inferred as number
```

## React-Specific Inference (الاستنتاج الخاص بـ React)

### `useState` Inference (استنتاج `useState`)

```typescript
// TypeScript infers from initial value
const [count, setCount] = useState(0); // number
const [name, setName] = useState(''); // string
const [items, setItems] = useState<string[]>([]); // Need explicit type for empty array

// Complex state
const [user, setUser] = useState({
  id: 1,
  name: 'Alice',
}); // { id: number; name: string }
```

### `useReducer` Inference (استنتاج `useReducer`)

```typescript
// TypeScript infers a lot from your reducer
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

// TypeScript knows the state type and dispatch signature
const [state, dispatch] = useReducer(reducer, { count: 0 });
```

### Event Handler Inference (استنتاج معالِج الأحداث)

```typescript
const Form = () => {
  // TypeScript infers the event type from usage
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Process form
  };

  // Or let inference handle it in JSX
  return (
    <form onSubmit={e => {
      // e is inferred as React.FormEvent<HTMLFormElement>
      e.preventDefault();
    }}>
      <input onChange={e => {
        // e is inferred as React.ChangeEvent<HTMLInputElement>
        console.log(e.target.value);
      }} />
    </form>
  );
};
```

## Control Flow Inference (الاستنتاج عبر تدفّق التحكم)

يصبح TypeScript أذكى كلّما ضيّقَت أنماطك:

```typescript
function processValue(value: string | number | null) {
  if (value === null) {
    return 'No value';
  }
  // TypeScript knows value is string | number here

  if (typeof value === 'string') {
    // TypeScript knows value is string here
    return value.toUpperCase();
  }

  // TypeScript knows value is number here
  return value.toFixed(2);
}
```

## Destructuring and Inference (التفكيك والاستنتاج)

```typescript
// TypeScript infers through destructuring
const { name, age } = user; // Types inferred from user

// In function parameters
function greet({ name, age }: User) {
  // name is string, age is number
  return `${name} is ${age} years old`;
}

// With arrays
const [first, second] = [1, 2, 3]; // both are number
const [str, num] = ['hello', 42]; // str is string, num is number
```

## The satisfies Operator (معامل satisfies)

قدّم TypeScript 4.9 المعامل `satisfies` لتحسين الاستنتاج مع القيود:

```typescript
// Without satisfies - loses specific types
const config: Record<string, string | number> = {
  port: 3000,
  host: 'localhost',
};
config.port.toFixed(); // Error! port is string | number

// With satisfies - keeps specific types
const config = {
  port: 3000,
  host: 'localhost',
} satisfies Record<string, string | number>;
config.port.toFixed(); // Works! port is number
```

## Common Inference Pitfalls (أخطاء الاستنتاج الشائعة)

### Widening (التوسيع (widening))

```typescript
// TypeScript widens types by default
let status = 'pending'; // string, not 'pending'
status = 'complete'; // Allowed

// Prevent widening with const
const status = 'pending'; // 'pending'

// Or with type annotation
let status: 'pending' | 'complete' = 'pending';
```

### Object Property Inference (استنتاج خصائص الكائنات)

```typescript
// Properties are widened
const config = {
  retries: 3,
  timeout: 1000,
};
// Type: { retries: number; timeout: number }

// Use as const for literal types
const config = {
  retries: 3,
  timeout: 1000,
} as const;
// Type: { readonly retries: 3; readonly timeout: 1000 }
```

### Function Return Type Issues (مشكلات أنواع إرجاع الدوال)

```typescript
// Sometimes you need explicit return types
function createUser(name: string) {
  if (!name) {
    return null; // Oops, now return type is User | null
  }
  return { id: Math.random(), name };
}

// Be explicit when the return type matters
function createUser(name: string): User {
  if (!name) {
    throw new Error('Name required');
  }
  return { id: Math.random(), name };
}
```

## Best Practices for React (أفضل الممارسات في React)

### Let Hooks Infer When Possible (دع الخُطّافات تستنتج متى أمكن)

```typescript
// ✅ Good - let TypeScript infer
const [count, setCount] = useState(0);
const mounted = useRef(false);
const id = useId();

// ❌ Unnecessary - TypeScript already knows
const [count, setCount] = useState<number>(0);
const mounted = useRef<boolean>(false);
const id: string = useId();
```

### Be Explicit at Component Boundaries (كن صريحًا عند حدود المكوّنات)

```typescript
// ✅ Always type props
interface CardProps {
  title: string;
  description?: string;
}

const Card = ({ title, description }: CardProps) => {
  // Let inference handle the rest
  const hasDescription = !!description;
  const charCount = title.length;

  return (
    <div>
      <h2>{title}</h2>
      {hasDescription && <p>{description}</p>}
    </div>
  );
};
```

### Use Inference for Event Handlers (استخدم الاستنتاج لمعالِجات الأحداث)

```typescript
const SearchForm = () => {
  return (
    <form
      onSubmit={e => {
        // Let TypeScript infer e as React.FormEvent<HTMLFormElement>
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        // Process form
      }}
    >
      <input
        onChange={e => {
          // Let TypeScript infer e as React.ChangeEvent<HTMLInputElement>
          console.log(e.target.value);
        }}
      />
    </form>
  );
};
```

## Performance Considerations (اعتبارات الأداء)

لا يؤثّر استنتاج الأنواع في أداء وقت التشغيل، لكنه قد يؤثّر في سرعة تصريف TypeScript:

```typescript
// Faster - explicit types
interface UserListProps {
  users: User[];
  onSelect: (user: User) => void;
}

const UserList = ({ users, onSelect }: UserListProps) => {
  // Implementation
};

// Slower - complex inference
const UserList = ({
  users,
  onSelect,
}: {
  users: Array<{
    id: number;
    name: string;
    email: string;
    profile: {
      avatar: string;
      bio: string;
    };
  }>;
  onSelect: (user: {
    id: number;
    name: string;
    email: string;
    profile: {
      avatar: string;
      bio: string;
    };
  }) => void;
}) => {
  // Implementation
};
```

## Real-World Example (مثال من العالم الحقيقي)

لنجمع كل ذلك معًا في مكوّن حقيقي:

```typescript
// Define types at boundaries
interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

interface TaskListProps {
  initialTasks?: Task[];
  onTaskComplete?: (taskId: string) => void;
}

const TaskList = ({ initialTasks = [], onTaskComplete }: TaskListProps) => {
  // Let inference handle internal state
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Inference for computed values
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'active') return !task.completed;
    return task.completed;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  // Event handlers with inferred types
  const handleToggle = (taskId: string) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    ));

    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      onTaskComplete?.(taskId);
    }
  };

  return (
    <div>
      <div>
        {/* Let TypeScript infer event types */}
        <select onChange={e => setFilter(e.target.value as typeof filter)}>
          <option value="all">All ({stats.total})</option>
          <option value="active">Active ({stats.active})</option>
          <option value="completed">Completed ({stats.completed})</option>
        </select>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task.id)}
              />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};
```

## Guidelines Summary (خلاصة الإرشادات)

### When to Let TypeScript Infer: (متى تدع TypeScript يستنتج:)

1. تهيئة المتغيّرات بقيم
2. أنواع إرجاع الدوال البسيطة
3. معاملات الدوال التمريرية في توابع المصفوفات
4. معالِجات الأحداث في JSX
5. معاملات الأنواع العامة ذات السياق الواضح
6. القيم المحسوبة والتحويلات

### When to Be Explicit: (متى تكون صريحًا:)

1. معاملات الدوال
2. خصائص المكوّنات
3. المصفوفات والكائنات الفارغة
4. أنواع الاتحادات والقيود
5. حدود واجهة API العامة
6. أنواع الإرجاع المعقّدة
7. حين يكون الاستنتاج `any`

## The Balance (التوازن)

المفتاح هو إيجاد التوازن الصحيح. فالإفراط في شروح الأنواع يجعل شيفرتك مطوّلة وأصعب في القراءة، والإفراط في نقصها يفقدك سلامة الأنواع. فاتّبع هذه المبادئ:

1. **كن صريحًا عند الحدود** — معاملات الدوال، وخصائص المكوّنات، وتصديرات الوحدات
2. **دع الاستنتاج يعمل في الداخل** — المتغيّرات المحلية، والقيم المحسوبة، والتحويلات البسيطة
3. **أضف الأنواع حين تضيف قيمة** — القيود، والتوثيق، ومنع الأخطاء
4. **احذف الأنواع التي لا تضيف شيئًا** — الشروح المكرّرة والاستنتاجات البديهية

تذكّر: استنتاج TypeScript موجود ليساعدك على كتابة شيفرة أنظف وأسهل في الصيانة. واستخدمه بحكمة، وستكون مكوّنات React لديك آمنةً من حيث الأنواع ومقروءةً في آنٍ واحد.
