const jsonserver =require('json-server')
// import jsonserver that  is  already installed

const server =  jsonserver.create()
// create a server using json server

server.use(jsonserver.defaults())
// returns middlewares used by JSON middlewares
// middlewares-json parsing, securties...

const route = jsonserver.router('db.json')
// tells that where the data to be stored

server.use(route)

server.listen(3000,()=>{
    console.log('server is running in port',3000)
})