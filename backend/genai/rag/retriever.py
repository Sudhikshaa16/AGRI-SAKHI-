import numpy as np
from .vector_store import get_all
from .embedder import create_embedding


def retrieve(query):

    query_vec = create_embedding(query)

    vectors, docs = get_all()

    if len(vectors) == 0:
        return ""

    similarity = np.dot(vectors, query_vec)

    index = similarity.argmax()

    return docs[index]