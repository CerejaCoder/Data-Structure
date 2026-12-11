import Queue from './Queue.js';
import Stack from './Stack.js';
import Set from './Set.js';

export default class Graph{
    constructor(isDirected = false){
        this.adjList = new Map();
        this.vertices = new Set();
        this.isDirected = isDirected;
    }

    getVertices(){
        return this.vertices.values();
    }

    getAdjList(){
        return this.adjList;
    }

    getNeighbors(v){
        return this.vertices.has(v) ? this.adjList.get(v).values() : [];
    }

    addVertex(v){
        if (!this.vertices.has(v)){
            this.vertices.add(v);
            this.adjList.set(v, new Set());
        }
    }

    addEdge(v1, v2){
        if (!this.vertices.has(v1)) this.addVertex(v1);
        if (!this.vertices.has(v2)) this.addVertex(v2);

        this.adjList.get(v1).add(v2);

        if (!this.isDirected) this.adjList.get(v2).add(v1);
    }

    removeVertex(v){
        if (!this.vertices.has(v)) return false;

        this.vertices.remove(v);
        this.adjList.delete(v);

        for (const u of this.getVertices()){
            this.adjList.get(u).remove(v);
        }

        return true;
    }

    removeEdge(v1, v2){
        if (!this.hasEdge(v1, v2)) return false;

        this.adjList.get(v1).remove(v2);

        if (!this.isDirected) this.adjList.get(v2).remove(v1);

        return true;
    }

    hasEdge(v1, v2){
        return this.vertices.has(v1) && this.vertices.has(v2) && this.adjList.get(v1).has(v2);
    }

    BFS(start, callback){
        if (!this.vertices.has(start)) return undefined;

        const queue = new Queue();
        const visited = new Set();

        queue.enqueue(start);
        visited.add(start);

        while (!queue.isEmpty()){
            const v = queue.dequeue();

            for (const neighbor of this.getNeighbors(v)){
                if (!visited.has(neighbor)){
                    queue.enqueue(neighbor);
                    visited.add(neighbor);
                } 
            }
            
            if (callback) callback(v);
        }
    }

    DFS(start, callback){
        if (!this.vertices.has(start)) return undefined;
        
        const stack = new Stack();
        const visited = new Set();

        stack.push(start);
        visited.add(start);
        
        if (callback) callback(start);

        while (!stack.isEmpty()){
            const v = stack.peek();
            let pushed = false;

            for (const neighbor of this.getNeighbors(v)){
                if (!visited.has(neighbor)){
                    stack.push(neighbor);
                    visited.add(neighbor);
                    pushed = true;
                    if (callback) callback(neighbor);
                    break;
                }
            }

            if (!pushed) stack.pop(); 
        }
    }

    minPath(start, end){
        if (!this.vertices.has(start) || !this.vertices.has(end)) return undefined;

        const visited = new Set();
        const predecessor = new Map();
        const queue = new Queue();

        queue.enqueue(start);

        for (const v of this.getVertices()){
            predecessor.set(v, null);
        }

        visited.add(start);

        while (!queue.isEmpty()){
            const v = queue.dequeue();

            for (const neighbor of this.getNeighbors(v)){
                if (!visited.has(neighbor)){
                    visited.add(neighbor);
                    predecessor.set(neighbor, v);
                    queue.enqueue(neighbor);
                }
            }
        }

        if (!visited.has(end)) return null;

        const path = [];

        for (let current = end; current !== null; current = predecessor.get(current)){
            path.push(current);
        }

        return path.reverse();
    }
}