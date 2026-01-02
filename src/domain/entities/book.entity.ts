export interface BookProps {
    id: string;
    title: string;
    summary: string;
    publishedYear: number;
    authorId: string;
    createdAt: Date;
    updatedAt: Date;
}

export class Book {
    private props: BookProps;

    constructor(props: BookProps) {
        this.props = { ...props };
    }

    get id() {
        return this.props.id;
    }

    get title() {
        return this.props.title;
    }

    get summary() {
        return this.props.summary;
    }

    get publishedYear() {
        return this.props.publishedYear;
    }

    get authorId() {
        return this.props.authorId;
    }

    updatedSummary(newSummary: string) {
        this.props.summary = newSummary;
        this.touch();
    }

    yearsSincePublished(): number {
        return new Date().getFullYear() - this.props.publishedYear;
    }

    private touch() {
        return this.props.updatedAt = new Date();
    }

    toPrimitives() {
        return { ...this.props };
    }
}