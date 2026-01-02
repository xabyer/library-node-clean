export interface AuthorProps {
    id: string;
    name: string;
    email: string;
    biography: string;
    birthDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export class Author {
    private props: AuthorProps;

    constructor(props: AuthorProps) {
        this.props = { ...props };
    }

    get id() {
        return this.props.id;
    }

    get name() {
        return this.props.name;
    }

    get email() {
        return this.props.email;
    }

    get biography() {
        return this.props.biography;
    }

    get birthDate() {
        return this.props.birthDate;
    }

    get createdAt() {
        return this.props.createdAt;
    }

    get updatedAt() {
        return this.props.createdAt;
    }


    updateBiograghy(newBiography: string) {
        this.props.biography = newBiography;
        this.touch();
    }

    getShortBiography(): string {
        return this.props.biography.length > 50
            ? this.props.biography.substring(0, 50) + "..."
            : this.props.biography;
    }

    private touch() {
        this.props.updatedAt = new Date();
    }

    toPrimitives() {
        return { ...this.props };
    }
}