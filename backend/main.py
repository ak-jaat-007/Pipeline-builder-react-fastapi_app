# /backend/main.py

from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
from fastapi.middleware.cors import CORSMiddleware # Import the CORS middleware

app = FastAPI()

# --- CORS Configuration ---
# Define the origins that are allowed to make requests
origins = [
    "http://localhost:3000", # The address of our React frontend
    "http://127.0.0.1:3000",
]

# Add the middleware to your app
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, etc.)
    allow_headers=["*"], # Allow all headers
)

# --- Pydantic Models ---
class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Any
    width: Any = None
    height: Any = None
    selected: Any = None
    positionAbsolute: Any = None
    dragging: Any = None

class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Any = None
    targetHandle: Any = None

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# --- DAG (Directed Acyclic Graph) Check ---

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    graph = {node.id: [] for node in nodes}
    for edge in edges:
        if edge.source in graph:
            graph[edge.source].append(edge.target)

    visited = set()
    recursion_stack = set()

    def dfs(node_id: str) -> bool:
        visited.add(node_id)
        recursion_stack.add(node_id)

        for neighbor in graph.get(node_id, []):
            if neighbor not in visited:
                if dfs(neighbor):
                    return True
            elif neighbor in recursion_stack:
                return True

        recursion_stack.remove(node_id)
        return False

    for node_id in graph:
        if node_id not in visited:
            if dfs(node_id):
                return False 

    return True


# --- API Endpoint ---

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    
    nodes = pipeline.nodes
    edges = pipeline.edges

    num_nodes = len(nodes)
    num_edges = len(edges)
    
    is_pipeline_dag = is_dag(nodes, edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_pipeline_dag
    }