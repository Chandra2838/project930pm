var {test} = require('@playwright/test');

test("test1" ,  async function({page}){

    console.log("test execution first")
})


test("test2" , async function({page}){

    console.log("test execution second ")
})

test("test3" , async function({page}){

    test.fixme("please fix my code ")
    console.log("test execution third")
})


test.slow("test4" , async function({page}){

    console.log("test execution fourth")
})



test.skip("test5" , async function({page}){

    console.log("test execution fifth")
})