import { alias, createModelSchema, primitive, PropSchema, serializable } from "serializr"

class Person {
    constructor(
        @serializable(alias("first_name")) public firstName: string,
        @serializable(alias("last_name", primitive())) public lastName: string
    ) {}

    @serializable active = true
    @serializable(true) score = 0
    @serializable(primitive()) note = ""
    @serializable(alias("display_name")) displayName = ""

    @serializable(primitive())
    get name() {
        return this.firstName
    }
}

class PrivateConstructor {
    private constructor(@serializable(alias("name")) public name: string) {}
}

const aliasFactory: (name: string, schema?: PropSchema) => PropSchema = alias
const schema: PropSchema = aliasFactory("nickname", primitive())
const jsonName: string = alias("name").jsonname

class Account {
    @serializable(schema) name = ""
}

createModelSchema(Account, { name: alias(jsonName, true) })
serializable(alias("first_name"))(Person, undefined, 0)
serializable(alias("display_name"))(Person.prototype, "displayName")
