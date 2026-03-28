
# ⚡ React Query (TanStack Query) — Complete Tutorial
 
> **From Installation to Advanced Features like Pagination & Infinite Scrolling**
> *Tutorial by Thapa Technical*
 
[![Tech](https://img.shields.io/badge/Library-TanStack%20Query-red)](https://tanstack.com/query)
[![Framework](https://img.shields.io/badge/Framework-React-blue)](https://react.dev)
[![Language](https://img.shields.io/badge/Language-JavaScript-yellow)]()
[![Views](https://img.shields.io/badge/Views-66K%2B-orange)]()
 
---
 
## 📖 About This Tutorial
 
This is a complete guide to **React Query (TanStack Query)** — from installation to advanced features. Whether you're a beginner or an experienced developer, this tutorial walks you through fetching data, managing state, and optimizing your React app step by step.
 
Topics covered include **polling, caching, pagination, mutations, and infinite scrolling** — everything you need to handle API requests efficiently in a real-world React application.
 

▶️ **Watch on YouTube:** [Thapa Technical](https://www.youtube.com/@thapatechnical)
📝 **Free Notes & Source Code:** [thapatechnical.com](https://www.thapatechnical.com/2024/1)
 
---
 
## ⏱️ Timeline
 
| Timestamp | Topic |
|---|---|
| `0:00` | Introduction to React Query (TanStack Query) |
| `3:44` | What is TanStack Query and its advantages |
| `11:50` | Installing TanStack Query in your project |
| `23:40` | Adding queryClient and QueryClientProvider in React |
| `38:20` | Fetching API data with React Query |
| `48:00` | Managing loading and error states using `useQuery` hook |
| `55:10` | Installing React Query DevTools |
| `1:05:30` | Understanding garbage collection in React Query |
| `1:17:00` | Managing stale time in React Query |
| `1:28:00` | Polling to grow your app like real-time apps |
| `1:35:50` | Using queryKeys in React Query |
| `1:52:10` | Implementing pagination with TanStack Query |
| `2:13:30` | Using `useMutation` to delete card data |
| `2:34:56` | Using `useMutation` to update card data |
| `2:50:38` | Implementing infinite scrolling with React Query |
| `3:18:45` | Using infiniteScroll with React Intersection Observer |
| `3:25:10` | Hosting a React Query website live on Hostinger |
 
---
 
## 🛠️ Tech Stack
 
| Category | Tool |
|---|---|
| **UI Library** | React.js |
| **Data Fetching** | TanStack Query (React Query v5) |
| **Dev Tools** | React Query DevTools |
| **Infinite Scroll** | React Intersection Observer |
| **Hosting** | Hostinger |
 
---
 
## 📦 Installation
 
```bash
# Create a React project
npm create vite@latest my-app -- --template react
cd my-app
 
# Install TanStack Query
npm install @tanstack/react-query
 
# Install React Query DevTools
npm install @tanstack/react-query-devtools
 
# Install Intersection Observer (for infinite scroll)
npm install react-intersection-observer
```
 
---
 
## ⚙️ Basic Setup
 
```jsx
// main.jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
 
const queryClient = new QueryClient()
 
ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <App />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
)
```
 
---
 
## 📚 Concepts Covered
 
### 🔹 useQuery — Fetching Data
```jsx
import { useQuery } from '@tanstack/react-query'
 
const { data, isLoading, isError } = useQuery({
  queryKey: ['posts'],
  queryFn: () => fetch('/api/posts').then(res => res.json()),
})
```
 
### 🔹 Stale Time & Garbage Collection
```jsx
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  staleTime: 1000 * 60 * 5,   // 5 minutes
  gcTime: 1000 * 60 * 10,     // 10 minutes
})
```
 
### 🔹 Polling (Real-time Data)
```jsx
const { data } = useQuery({
  queryKey: ['liveData'],
  queryFn: fetchLiveData,
  refetchInterval: 3000, // refetch every 3 seconds
})
```
 
### 🔹 Pagination
```jsx
const { data } = useQuery({
  queryKey: ['posts', page],
  queryFn: () => fetchPosts(page),
  keepPreviousData: true,
})
```
 
### 🔹 useMutation — Update / Delete
```jsx
import { useMutation, useQueryClient } from '@tanstack/react-query'
 
const queryClient = useQueryClient()
 
const deleteMutation = useMutation({
  mutationFn: (id) => fetch(`/api/posts/${id}`, { method: 'DELETE' }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
})
```
 
### 🔹 Infinite Scrolling
```jsx
import { useInfiniteQuery } from '@tanstack/react-query'
 
const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ['posts'],
  queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam),
  getNextPageParam: (lastPage, pages) => lastPage.nextPage,
})
```
 
---
 
## 📁 Project Structure
 
```
react-query-tutorial/
│
├── src/
│   ├── components/
│   │   ├── PostList.jsx
│   │   ├── Pagination.jsx
│   │   └── InfiniteScroll.jsx
│   ├── hooks/
│   │   └── usePosts.js
│   ├── api/
│   │   └── posts.js
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```
 
---
 
## 🔗 Resources
 
- 📺 [Watch Full Tutorial](https://www.youtube.com/@thapatechnical)
- 📝 [Free Notes & Source Code](https://www.thapatechnical.com/2024/1)
- 💸 [All Source Code (₹249)](https://thapatechnical.shop/source-code)
- 📖 [TanStack Query Official Docs](https://tanstack.com/query/latest)
 
---
 
## 🚀 Pre-Requisites
 
Before starting this tutorial, it's recommended to have basic knowledge of:
 
- HTML & CSS
- JavaScript (Basics + Advanced)
- React.js Fundamentals
 
---
 
## 👨‍🏫 Instructor
 
**Thapa Technical**
- 🔗 [YouTube Channel](https://www.youtube.com/@thapatechnical)
- 📷 [Instagram](https://www.instagram.com/thapatechnical)
- 🗨️ [Discord Community](https://discord.com)
- 🌐 [Website](https://www.thapatechnical.com)
 
---
 
## 📜 License
 
This repository is for **educational purposes only**. All course content belongs to **Thapa Technical**.
 
---
 
> ⭐ If this helped you, please **star** the repo and share it with fellow developers!