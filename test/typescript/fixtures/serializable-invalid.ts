import { alias, primitive, serializable } from "serializr"

class InvalidDecorators {
    constructor(
        @serializable(primitive()) public name: string,
        @serializable(true) public active: boolean
    ) {}

    update(@serializable(alias("argument")) argument: string) {}
}

serializable(alias("name"))(InvalidDecorators, undefined)
