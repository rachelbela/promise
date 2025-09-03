class MyPromise {
    static PENDING = 'pending';
    static FULFILLED = 'fulfilled';
    static REJECTED = 'rejected';
    constructor(executor){
        this.state = MyPromise.PENDING;
        this.value = undefined;
        this.reason = undefined;
        this.onFulfilledCb = [];
        this.onRejectedCb = [];
        const resolve = (value)=>{
            if(this.state === MyPromise.PENDING){
                this.state = MyPromise.FULFILLED;
                this.value = value;
                this.onFulfilledCb.forEach(cb => cb(value))
            }
        }
        const reject = (reason) =>{
            if(this.state === MyPromise.PENDING){
                this.state = MyPromise.REJECTED;
                this.reason = reason
                this.onRejectedCb.forEach(cb => cb(reason))
            }
        }
        try{
            executor(resolve,reject);
        }catch(e){
            reject(e)
        }
    }

    then(onFulfilled,onRejected){
        onFulfilled = typeof onFulfilled === "function" ?onFulfilled: value => value ;
        onRejected = typeof onRejected === "function" ? onRejected:reason => {throw Error(reason)};

        return new MyPromise((resolve,reject)=>{
            if(this.state === MyPromise.FULFILLED){
                setTimeout(() => {
                    try{
                        const result = onFulfilled(this.value);
                        if(result instanceof MyPromise){
                            result.then((value) => resolve(value),(reason)=>reject(reason))
                        } else {
                            resolve(result)
                        }
                    }catch(e){
                        reject(e)
                    }
                })
            }else if (this.state === MyPromise.REJECTED){
                setTimeout(()=>{
                    try{
                        const result = onRejected(this.reason);
                        if(result instanceof MyPromise){
                            result.then((value) => resolve(value),(reason)=>reject(reason))
                        } else {
                            resolve(result)
                        }
                    }catch(e){
                        reject(e)
                    }
                })
            }else{
                this.onFulfilledCb.push(value => {
                    setTimeout(() => {
                        try{
                            const result = onFulfilled(value);
                            if(result instanceof MyPromise){
                                result.then((value) => resolve(value),(reason)=>reject(reason))
                            } else {
                                resolve(result)
                            }
                        }catch(e){
                            reject(e)
                        }
                    })
                });
                this.onRejectedCb.push(reason => {
                    setTimeout(()=>{
                        try{
                            const result = onRejected(reason);
                            if(result instanceof MyPromise){
                                result.then((value) => resolve(value),(reason)=>reject(reason))
                            } else {
                                resolve(result)
                            }
                        }catch(e){
                            reject(e)
                        }

                    })
                });
            }

        })
    }
}
// console.log('1')
// let promise = new MyPromise((resolve, reject) => {
//     console.log('2')
//     setTimeout(() => {
//         resolve('成功')
//         console.log('4')
//     })
// })
// promise.then(
//     value => { console.log(value)},
//     reason => { console.log(reason)}
// )
// console.log('3')

// console.log('1')
// let promise = new MyPromise((resolve, reject) => {
//     console.log('2')
//     resolve('成功')
// })
// promise.then(
//     value => { console.log(value)},
//     reason => { console.log(reason)}
// )
// console.log('3')

// console.log('1')
// let promise = new MyPromise((resolve, reject) => {
//     console.log('2')
//     setTimeout(() => {
//         resolve('成功')
//         console.log('4')
//     })
// })
// promise.then(value => {
//     console.log(value)
//     return 'hello'
// }).then(value=>{
//     console.log(value)
// })
// console.log('3')


console.log('1')
let promise = new MyPromise((resolve, reject) => {
    console.log('2')
    setTimeout(() => {
        resolve('成功')
        console.log('4')
    })
})
promise.then(value => {
    console.log(value)
    const p2 = new MyPromise((resolve,reject)=>{
        console.log("5")
        resolve("hello")
    })
    return p2
}).then(value=>{
    console.log(value)
    throw new Error('失败')
}).then(
    value=>console.log(value),
    reason=>console.log(reason.message) //输出： 失败
)
console.log('3')
