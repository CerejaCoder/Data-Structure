function compareFN(value1, value2){
    if (value1 > value2) return 1;
    else if (value1 === value2) return 0;
    return -1;
}

class Node {
    constructor(key){
        this.key = key;
        this.left = undefined;
        this.right = undefined;
    }
}

export class BST{
    constructor(compare = compareFN){
        this.root = undefined;
        this.compare = compare;
    }

    clear(){
        this.root = undefined;
    }

    isEmpty(){
        return this.root === undefined;
    }

    getRoot(){
        return this.root;
    }

    min(){
        if (this.isEmpty()) return undefined;
        return this.getMin(this.root);
    }

    getMin(node){
        if (node.left) return this.getMin(node.left);
        return node;
    }

    max(){
        if (this.isEmpty()) return undefined;
        return this.getMax(this.root);
    }

    getMax(node){
        if (node.right) return this.getMax(node.right);
        return node;
    }

    contains(value){
        return this.search(value, this.root);
    }

    search(value, node){
        if (node == undefined) return false;
        else if (this.compare(value, node.key) === 0) return true;
        else if (this.compare(value, node.key) > 0) return this.search(value, node.right);
        return this.search(value, node.left);
    }

    insert(value){
        this.root = this.insertValue(value, this.root);
    }

    insertValue(value, node){
        if (!node) return new Node(value);
        else if (this.compare(value, node.key) > 0) node.right = this.insertValue(value, node.right);
        else if (this.compare(value, node.key) < 0) node.left = this.insertValue(value, node.left);
        return node
    }

    preOrder(callback){
        this.visitPreOrder(this.root, callback);
    }

    visitPreOrder(node, callback){
        if (node){
            callback(node);
            this.visitPreOrder(node.left, callback);
            this.visitPreOrder(node.right, callback);
        }
    }

    inOrder(callback){
        this.visitInOrder(this.root, callback);
    }

    visitInOrder(node, callback){
        if (node){
            this.visitInOrder(node.left, callback);
            callback(node);
            this.visitInOrder(node.right, callback);
        }
    }

    postOrder(callback){
        this.visitPostOrder(this.root, callback);
    }

    visitPostOrder(node, callback){
        if (node){
            this.visitPostOrder(node.left, callback);
            this.visitPostOrder(node.right, callback);
            callback(node);
        }
    }

    height(){
        return this.getHeight(this.root);
    }

    getHeight(node){
        if (node == undefined) return 0;
        
        return Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    }

    size(){
        return this.getSize(this.root);
    }

    getSize(node){
        if (node == undefined) return 0;

        return this.getSize(node.right) + this.getSize(node.left) + 1;
    }

    remove(value){
        this.root = this.removeValue(value, this.root);
    }

    removeValue(value, node){
        if (!node) return undefined;
        else if (this.compare(value, node.key) > 0){
            node.right = this.removeValue(value, node.right);
            return node;
        }
        else if (this.compare(value, node.key) < 0){
            node.left = this.removeValue(value, node.left);
            return node;
        } 
        else {
            if (!node.left && !node.right) return undefined;
            else if (node.left){
                node.key = this.getMax(node.left).key;
                node.left = this.removeValue(node.key, node.left);
                return node;
            } else {
                node.key = this.getMin(node.right).key;
                node.right = this.removeValue(node.key, node.right);
                return node;
            }
        }
    }
}