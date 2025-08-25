import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  CircularProgress
} from "@mui/material";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <CircularProgress />
      </div>
    );
  }

  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={4} key={p.id}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image={p.image}
              alt={p.title}
              style={{ objectFit: "contain", padding: "1rem" }}
            />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {p.title}
              </Typography>
              <Typography variant="body1" color="green">
                ${p.price}
              </Typography>
              <Typography variant="body2">
                ⭐ {p.rating.rate} ({p.rating.count})
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
